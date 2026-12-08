// Lógica pura del refresco en segundo plano (services/backgroundRefresh.ts), separada para poder
// testearla sin módulos nativos.

/** Motivo con que termina cada ejecución de la tarea (propiedad `reason` de `background_refresh`) */
export type BackgroundRefreshReason =
  | 'ok'
  | 'no_coords'
  | 'no_permission'
  | 'no_alerts'
  | 'network'
  | 'quota'
  | 'error';

export function isValidCoords(
  loc: { latitude?: unknown; longitude?: unknown } | null | undefined
): loc is { latitude: number; longitude: number } {
  if (!loc) return false;
  const { latitude, longitude } = loc;
  return (
    typeof latitude === 'number' &&
    typeof longitude === 'number' &&
    Number.isFinite(latitude) &&
    Number.isFinite(longitude) &&
    Math.abs(latitude) <= 90 &&
    Math.abs(longitude) <= 180
  );
}

/** La tarea solo se registra si hay alguna alerta activa: sin alertas no gasta ejecuciones ni cuota */
export function shouldRegisterBackgroundRefresh(activeAlerts: readonly string[]): boolean {
  return activeAlerts.length > 0;
}

export type RegistrationAction = 'register' | 'reregister' | 'unregister' | 'none';

/**
 * Qué hacer con el registro de la tarea. `registerTaskAsync` no hace nada si ya está registrada,
 * así que un cambio de intervalo en una versión nueva solo llega a quien ya la tenía si se da de
 * baja y se vuelve a registrar: se compara el intervalo guardado al registrar con el actual (un
 * registro sin intervalo guardado también se rehace).
 */
export function decideRegistration(params: {
  activeAlerts: readonly string[];
  isRegistered: boolean;
  storedIntervalMinutes: number | null;
  intervalMinutes: number;
}): RegistrationAction {
  const { activeAlerts, isRegistered, storedIntervalMinutes, intervalMinutes } = params;
  if (!shouldRegisterBackgroundRefresh(activeAlerts)) return isRegistered ? 'unregister' : 'none';
  if (!isRegistered) return 'register';
  return storedIntervalMinutes === intervalMinutes ? 'none' : 'reregister';
}

// Visual Crossing responde 429 al agotar la cuota diaria, con un texto del tipo "You have exceeded
// the maximum number of daily result records for your account".
const QUOTA_TEXT = /exceed|maximum (daily|number)|daily (cost|limit|result)|quota|too many requests/i;
const NETWORK_TEXT = /network request failed|network error|timed? ?out|timeout|aborted|failed to fetch|internet/i;

/** Clasifica el error de un fetch de tiempo. Cuota antes que red: un 429 nunca cuenta como caída. */
export function classifyFetchError(error: unknown): 'quota' | 'network' | 'error' {
  if (error && typeof error === 'object') {
    const { status, body, message, name } = error as {
      status?: unknown; body?: unknown; message?: unknown; name?: unknown;
    };
    if (typeof status === 'number') {
      if (status === 429) return 'quota';
      if (typeof body === 'string' && QUOTA_TEXT.test(body)) return 'quota';
      return 'error';
    }
    if (name === 'TimeoutError' || name === 'AbortError') return 'network';
    if (typeof message === 'string' && NETWORK_TEXT.test(message)) return 'network';
  }
  return 'error';
}

export type TimeAgo =
  | { unit: 'justNow' }
  | { unit: 'minutes' | 'hours' | 'days'; count: number };

/** Antigüedad de `then` respecto a `now`, en la unidad más grande que cabe (redondeo hacia abajo) */
export function timeAgo(then: number, now: number): TimeAgo {
  const minutes = Math.floor(Math.max(0, now - then) / 60000);
  if (minutes < 1) return { unit: 'justNow' };
  if (minutes < 60) return { unit: 'minutes', count: minutes };
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return { unit: 'hours', count: hours };
  return { unit: 'days', count: Math.floor(hours / 24) };
}
