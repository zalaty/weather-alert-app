import AsyncStorage from '@react-native-async-storage/async-storage';
import { useWeatherStore } from '../store/weatherStore';
import { isValidCoords } from '../utils/backgroundRefresh';
import { WeatherData } from './weatherApi';

// Persistencia selectiva del store (sin middleware de Zustand, mismo estilo que alertsStorage):
//  - preferencia de unidades
//  - último tiempo obtenido por GPS, para pintar Home al instante en el arranque en frío
//    mientras se refresca en segundo plano (y como respaldo si no hay conexión)
//
// Solo se guarda el snapshot de GPS, nunca una ciudad buscada a mano: un arranque nuevo sigue
// empezando siempre por la ubicación real del usuario, como antes.

const UNITS_KEY = 'units';
const SNAPSHOT_KEY = 'lastWeatherSnapshot';
const SNAPSHOT_VERSION = 1;
// Más allá de esto el dato no aporta nada útil ni siquiera como respaldo
const SNAPSHOT_MAX_AGE = 12 * 60 * 60 * 1000;

type Units = 'metric' | 'us';

interface WeatherSnapshot {
  v: number;
  units: Units;
  weatherData: WeatherData;
  location: { latitude: number; longitude: number; name?: string };
  lastUpdated: number;
}

let subscribed = false;
let hydrated = false;

/** Escribe el snapshot de GPS. Lo usan la suscripción al store y el refresco en segundo plano. */
export async function saveGpsSnapshot(data: Omit<WeatherSnapshot, 'v'>): Promise<void> {
  const snapshot: WeatherSnapshot = { v: SNAPSHOT_VERSION, ...data };
  await AsyncStorage.setItem(SNAPSHOT_KEY, JSON.stringify(snapshot));
}

export async function loadUnitsPreference(): Promise<Units> {
  const raw = await AsyncStorage.getItem(UNITS_KEY);
  return raw === 'us' ? 'us' : 'metric';
}

/**
 * Últimas coordenadas de GPS guardadas (las del snapshot), sin límite de antigüedad, y el nombre
 * de esa ubicación. Las usa el refresco en segundo plano, que nunca pide una ubicación nueva.
 */
export async function loadGpsLocation(): Promise<{ latitude: number; longitude: number; name?: string } | null> {
  try {
    const raw = await AsyncStorage.getItem(SNAPSHOT_KEY);
    if (!raw) return null;
    const snap = JSON.parse(raw) as WeatherSnapshot;
    if (snap.v !== SNAPSHOT_VERSION || !isValidCoords(snap.location)) return null;
    const name = snap.location.name || snap.weatherData?.location || undefined;
    return { latitude: snap.location.latitude, longitude: snap.location.longitude, name };
  } catch {
    return null;
  }
}

/**
 * Fuera de la app montada (tarea en segundo plano) el store no se ha hidratado y tendría las
 * unidades por defecto (métrico). Carga solo las unidades guardadas, y solo si la app no ha
 * hidratado ya el store: si está abierta en el mismo runtime de JS, no se pisa nada.
 */
export async function ensureUnitsHydrated(): Promise<void> {
  if (hydrated) return;
  const units = await loadUnitsPreference();
  if (!hydrated) useWeatherStore.getState().setUnits(units);
}

/**
 * Último tiempo obtenido por GPS, con las unidades en que se pidió. Lo usa el planificador de
 * alertas cuando en pantalla hay una ciudad buscada/guardada: las alertas siguen atadas al GPS.
 */
export async function loadGpsSnapshot(): Promise<{ weatherData: WeatherData; units: Units } | null> {
  try {
    const raw = await AsyncStorage.getItem(SNAPSHOT_KEY);
    if (!raw) return null;
    const snap = JSON.parse(raw) as WeatherSnapshot;
    if (snap.v !== SNAPSHOT_VERSION || !snap.weatherData) return null;
    return { weatherData: snap.weatherData, units: snap.units };
  } catch {
    return null;
  }
}

export async function hydrateWeatherStore(): Promise<void> {
  try {
    const [rawUnits, rawSnapshot] = await Promise.all([
      AsyncStorage.getItem(UNITS_KEY),
      AsyncStorage.getItem(SNAPSHOT_KEY),
    ]);
    const units: Units = rawUnits === 'us' ? 'us' : 'metric';
    const patch: Parameters<ReturnType<typeof useWeatherStore.getState>['hydrate']>[0] = { units };

    if (rawSnapshot) {
      const snap = JSON.parse(rawSnapshot) as WeatherSnapshot;
      const isUsable =
        snap.v === SNAPSHOT_VERSION &&
        snap.units === units &&
        Date.now() - snap.lastUpdated < SNAPSHOT_MAX_AGE;
      if (isUsable) {
        patch.weatherData = snap.weatherData;
        patch.location = snap.location;
        patch.lastUpdated = snap.lastUpdated;
      }
    }

    useWeatherStore.getState().hydrate(patch);
    hydrated = true;
  } catch (e) {
    console.error('Error hydrating weather store:', e);
  }

  subscribeToChanges();
}

function subscribeToChanges() {
  if (subscribed) return;
  subscribed = true;

  useWeatherStore.subscribe((state, prev) => {
    if (state.units !== prev.units) {
      AsyncStorage.setItem(UNITS_KEY, state.units).catch(() => {});
    }

    const isFreshGpsData =
      state.weatherData !== prev.weatherData &&
      state.weatherData != null &&
      state.location != null &&
      state.lastUpdated != null &&
      !state.isManualLocation &&
      !state.isFromPersistedCache;

    if (isFreshGpsData) {
      saveGpsSnapshot({
        units: state.units,
        weatherData: state.weatherData!,
        location: state.location!,
        lastUpdated: state.lastUpdated!,
      }).catch(() => {});
    }
  });
}
