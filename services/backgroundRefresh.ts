import AsyncStorage from '@react-native-async-storage/async-storage';
import { isRunningInExpoGo } from 'expo';
import * as BackgroundTask from 'expo-background-task';
import * as TaskManager from 'expo-task-manager';
import { initI18n } from '../i18n';
import {
  BackgroundRefreshReason, classifyFetchError, decideRegistration,
} from '../utils/backgroundRefresh';
import { replanAlerts } from './alertScheduler';
import { AlertType, loadActiveAlerts } from './alertsStorage';
import { posthog, trackEvent } from './analytics';
import { isNotificationPermissionGranted } from './notifications';
import { fetchWeather } from './weatherApi';
import {
  ensureUnitsHydrated, loadGpsLocation, loadUnitsPreference, saveGpsSnapshot,
} from './weatherPersistence';

// Refresco en segundo plano: vuelve a pedir el tiempo y replanifica las alertas aunque el usuario
// no abra la app. Es un cliente más de replanAlerts(), igual que useWeather y la pantalla de alertas.
//
// IMPORTANTE: este módulo define la tarea con TaskManager.defineTask al cargarse, y eso tiene que
// ocurrir en el ámbito global en cuanto se evalúa el bundle, aunque no se monte ningún componente
// (en segundo plano no se monta). Por eso lo importa index.ts, el punto de entrada real de la app.
//
// Decisión: NUNCA se pide una ubicación nueva. Se usan las últimas coordenadas de GPS guardadas en
// el snapshot. Pedir ubicación en segundo plano exige ACCESS_BACKGROUND_LOCATION (formulario de
// justificación y revisión aparte en Play). Si el usuario se mueve, se corrige al abrir la app.

export const BACKGROUND_REFRESH_TASK = 'avisa-background-refresh';

/**
 * Intervalo mínimo entre ejecuciones, en minutos. Android (WorkManager) lo trata como mínimo: con
 * Doze/App Standby la tarea puede ejecutarse bastante más tarde, nunca antes.
 *
 * 4 h: con queryCost = 1 por fetch (medido el 2026-12-08) y 2 aperturas manuales al día, cada
 * usuario con alertas gasta ~8 registros/día → ~125 usuarios con alertas en el plan gratuito de
 * Visual Crossing (1000/día). Cada 2 h serían ~71 y cada 6 h ~166. Con avisos programados 60 min
 * antes del evento, una previsión de como mucho 4 h de antigüedad es suficiente.
 *
 * Se puede cambiar en una versión nueva: syncBackgroundRefreshRegistration compara este valor con
 * el guardado al registrar y, si difiere, da de baja la tarea y la vuelve a registrar.
 */
export const BACKGROUND_REFRESH_INTERVAL_MINUTES = 240;

/** Un fetch colgado no debe agotar la ventana de ejecución (Android corta el worker a los 10 min) */
const FETCH_TIMEOUT_MS = 30_000;
const FLUSH_TIMEOUT_MS = 10_000;

/** Última ejecución correcta (ms epoch), para la línea de diagnóstico de Ajustes */
const LAST_REFRESH_KEY = 'backgroundRefreshLastOk';

export async function loadLastBackgroundRefresh(): Promise<number | null> {
  try {
    const raw = await AsyncStorage.getItem(LAST_REFRESH_KEY);
    const value = raw ? Number(raw) : NaN;
    return Number.isFinite(value) ? value : null;
  } catch {
    return null;
  }
}

function withTimeout<T>(promise: Promise<T>, ms: number): Promise<T> {
  return new Promise<T>((resolve, reject) => {
    const timer = setTimeout(() => {
      const err = new Error(`Timed out after ${ms} ms`);
      err.name = 'TimeoutError';
      reject(err);
    }, ms);
    promise.then(
      (v) => { clearTimeout(timer); resolve(v); },
      (e) => { clearTimeout(timer); reject(e); }
    );
  });
}

export interface BackgroundRefreshOutcome {
  reason: BackgroundRefreshReason;
  hadCoords: boolean;
  scheduledCount: number;
  ms: number;
}

/**
 * Una ejecución completa. Nunca lanza: cualquier fallo termina con su `reason`, y el evento
 * `background_refresh` se envía SIEMPRE, también cuando se sale pronto.
 */
export async function runBackgroundRefresh(): Promise<BackgroundRefreshOutcome> {
  const startedAt = Date.now();
  let reason: BackgroundRefreshReason = 'error';
  let hadCoords = false;
  let scheduledCount = 0;

  try {
    const location = await loadGpsLocation();
    hadCoords = location != null;
    if (!location) {
      reason = 'no_coords';
      return finish();
    }

    // Se consulta sin pedir: en segundo plano no se puede mostrar el diálogo del sistema
    if (!(await isNotificationPermissionGranted())) {
      reason = 'no_permission';
      return finish();
    }

    // Defensivo: la tarea se da de baja al desactivar todas las alertas, pero si esa baja fallara
    // no se gasta cuota de API en balde.
    if ((await loadActiveAlerts()).length === 0) {
      reason = 'no_alerts';
      return finish();
    }

    // Sin la app montada no se han inicializado ni el idioma (los textos saldrían como claves y la
    // API recibiría el idioma por defecto) ni las unidades del store (que replanAlerts usa para
    // el texto de los avisos).
    await initI18n();
    await ensureUnitsHydrated();
    const units = await loadUnitsPreference();

    let weatherData;
    try {
      weatherData = await withTimeout(
        fetchWeather(location.latitude, location.longitude, units, { cityName: location.name }),
        FETCH_TIMEOUT_MS
      );
    } catch (e) {
      // Cuota agotada o red caída: no se reintenta en este ciclo, se espera al siguiente
      reason = classifyFetchError(e);
      console.warn('Background refresh fetch failed:', e);
      return finish();
    }

    // Mismo snapshot que deja la app en primer plano: Home lo pintará al abrirla
    await saveGpsSnapshot({
      units,
      weatherData,
      location: { latitude: location.latitude, longitude: location.longitude },
      lastUpdated: Date.now(),
    });

    const result = await replanAlerts({ gpsData: { weatherData, units } });
    scheduledCount = result.scheduledCount;
    reason = result.ok ? 'ok' : 'error';
    if (result.ok) await AsyncStorage.setItem(LAST_REFRESH_KEY, String(Date.now()));
  } catch (e) {
    reason = 'error';
    console.error('Background refresh error:', e);
  }
  return finish();

  async function finish(): Promise<BackgroundRefreshOutcome> {
    const outcome = { reason, hadCoords, scheduledCount, ms: Date.now() - startedAt };
    trackEvent('background_refresh', {
      ok: reason === 'ok',
      reason,
      had_coords: hadCoords,
      scheduled_count: scheduledCount,
      ms: outcome.ms,
    });
    // PostHog envía por lotes: sin vaciar la cola, el proceso puede morir antes de mandar el evento
    try {
      if (posthog) await withTimeout(posthog.flush(), FLUSH_TIMEOUT_MS);
    } catch {
      // El evento queda en la cola persistida de PostHog y saldrá en el siguiente envío
    }
    return outcome;
  }
}

// Definición global (ver la nota de arriba). Siempre devuelve Success: un fallo de red o de cuota
// no debe dejar la tarea en estado de error, la siguiente ejecución lo vuelve a intentar.
TaskManager.defineTask(BACKGROUND_REFRESH_TASK, async () => {
  try {
    await runBackgroundRefresh();
  } catch {
    // runBackgroundRefresh no lanza; esto es solo una red de seguridad
  }
  return BackgroundTask.BackgroundTaskResult.Success;
});

/** Intervalo (minutos) con el que se registró la tarea, para detectar cambios entre versiones */
const REGISTERED_INTERVAL_KEY = 'backgroundRefreshIntervalMinutes';

async function loadRegisteredInterval(): Promise<number | null> {
  const raw = await AsyncStorage.getItem(REGISTERED_INTERVAL_KEY);
  const value = raw ? Number(raw) : NaN;
  return Number.isFinite(value) ? value : null;
}

async function register(): Promise<void> {
  await BackgroundTask.registerTaskAsync(BACKGROUND_REFRESH_TASK, {
    minimumInterval: BACKGROUND_REFRESH_INTERVAL_MINUTES,
  });
  await AsyncStorage.setItem(REGISTERED_INTERVAL_KEY, String(BACKGROUND_REFRESH_INTERVAL_MINUTES));
}

async function unregister(): Promise<void> {
  await BackgroundTask.unregisterTaskAsync(BACKGROUND_REFRESH_TASK);
  await AsyncStorage.removeItem(REGISTERED_INTERVAL_KEY);
}

let syncQueue: Promise<void> = Promise.resolve();

/**
 * Registra la tarea si hay alguna alerta activa y la da de baja si no hay ninguna. Si ya estaba
 * registrada con otro intervalo (BACKGROUND_REFRESH_INTERVAL_MINUTES cambió en una versión nueva),
 * la da de baja y la vuelve a registrar con el actual. Se llama al arrancar la app y cada vez que
 * cambian las alertas. No hay ninguna baja por inactividad: el usuario que nunca abre la app porque
 * las notificaciones ya le sirven es justo el que la necesita.
 */
export function syncBackgroundRefreshRegistration(activeAlerts?: readonly AlertType[]): Promise<void> {
  syncQueue = syncQueue.then(async () => {
    // En Expo Go no existe: registerTaskAsync solo avisaría por consola
    if (isRunningInExpoGo()) return;
    try {
      const [alerts, isRegistered, storedIntervalMinutes] = await Promise.all([
        activeAlerts ?? loadActiveAlerts(),
        TaskManager.isTaskRegisteredAsync(BACKGROUND_REFRESH_TASK),
        loadRegisteredInterval(),
      ]);
      const action = decideRegistration({
        activeAlerts: alerts,
        isRegistered,
        storedIntervalMinutes,
        intervalMinutes: BACKGROUND_REFRESH_INTERVAL_MINUTES,
      });
      if (action === 'register') {
        await register();
      } else if (action === 'reregister') {
        await unregister();
        await register();
      } else if (action === 'unregister') {
        await unregister();
      }
    } catch (e) {
      console.error('Error syncing background refresh registration:', e);
    }
  });
  return syncQueue;
}
