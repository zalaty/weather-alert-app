import {
  classifyFetchError,
  decideRegistration,
  isValidCoords,
  shouldRegisterBackgroundRefresh,
  timeAgo,
} from '../utils/backgroundRefresh';

class FakeApiError extends Error {
  constructor(public status: number, public body: string) {
    super(`Weather API error: ${status}`);
  }
}

describe('classifyFetchError', () => {
  it('429 es cuota, con o sin texto', () => {
    expect(classifyFetchError(new FakeApiError(429, ''))).toBe('quota');
    expect(classifyFetchError(new FakeApiError(429, 'Too many requests'))).toBe('quota');
  });

  it('el texto de límite de Visual Crossing es cuota aunque el estado no sea 429', () => {
    const body =
      'You have exceeded the maximum number of daily result records for your account. Please add a credit card.';
    expect(classifyFetchError(new FakeApiError(400, body))).toBe('quota');
  });

  it('otros estados HTTP son error, no red', () => {
    expect(classifyFetchError(new FakeApiError(500, 'Internal error'))).toBe('error');
    expect(classifyFetchError(new FakeApiError(401, 'Invalid API key'))).toBe('error');
  });

  it('fallos de fetch y tiempo agotado son red', () => {
    expect(classifyFetchError(new TypeError('Network request failed'))).toBe('network');
    const timeout = new Error('Timed out after 30000 ms');
    timeout.name = 'TimeoutError';
    expect(classifyFetchError(timeout)).toBe('network');
    const abort = new Error('x');
    abort.name = 'AbortError';
    expect(classifyFetchError(abort)).toBe('network');
  });

  it('cualquier otra cosa es error', () => {
    expect(classifyFetchError(new SyntaxError('Unexpected token < in JSON'))).toBe('error');
    expect(classifyFetchError('boom')).toBe('error');
    expect(classifyFetchError(null)).toBe('error');
    expect(classifyFetchError(undefined)).toBe('error');
  });
});

describe('isValidCoords', () => {
  it('acepta coordenadas reales, incluidos 0 y los extremos', () => {
    expect(isValidCoords({ latitude: 40.4168, longitude: -3.7038 })).toBe(true);
    expect(isValidCoords({ latitude: 0, longitude: 0 })).toBe(true);
    expect(isValidCoords({ latitude: -90, longitude: 180 })).toBe(true);
  });

  it('rechaza ausentes, no numéricas o fuera de rango', () => {
    expect(isValidCoords(null)).toBe(false);
    expect(isValidCoords(undefined)).toBe(false);
    expect(isValidCoords({})).toBe(false);
    expect(isValidCoords({ latitude: '40', longitude: -3 })).toBe(false);
    expect(isValidCoords({ latitude: NaN, longitude: 0 })).toBe(false);
    expect(isValidCoords({ latitude: 91, longitude: 0 })).toBe(false);
    expect(isValidCoords({ latitude: 0, longitude: -181 })).toBe(false);
  });
});

describe('shouldRegisterBackgroundRefresh', () => {
  it('solo con alguna alerta activa', () => {
    expect(shouldRegisterBackgroundRefresh([])).toBe(false);
    expect(shouldRegisterBackgroundRefresh(['rain'])).toBe(true);
    expect(shouldRegisterBackgroundRefresh(['wind', 'temp_low'])).toBe(true);
  });
});

describe('decideRegistration', () => {
  const base = { intervalMinutes: 240 };

  it('registra si hay alertas y no está registrada', () => {
    expect(decideRegistration({ ...base, activeAlerts: ['rain'], isRegistered: false, storedIntervalMinutes: null })).toBe('register');
    // Un intervalo guardado de un registro anterior no importa si ya no está registrada
    expect(decideRegistration({ ...base, activeAlerts: ['rain'], isRegistered: false, storedIntervalMinutes: 120 })).toBe('register');
  });

  it('no toca nada si ya está registrada con el mismo intervalo', () => {
    expect(decideRegistration({ ...base, activeAlerts: ['rain', 'wind'], isRegistered: true, storedIntervalMinutes: 240 })).toBe('none');
  });

  it('vuelve a registrar si el intervalo cambió o no consta', () => {
    expect(decideRegistration({ ...base, activeAlerts: ['rain'], isRegistered: true, storedIntervalMinutes: 120 })).toBe('reregister');
    expect(decideRegistration({ ...base, activeAlerts: ['rain'], isRegistered: true, storedIntervalMinutes: null })).toBe('reregister');
  });

  it('da de baja sin alertas, y sin alertas ni registro no hace nada', () => {
    expect(decideRegistration({ ...base, activeAlerts: [], isRegistered: true, storedIntervalMinutes: 240 })).toBe('unregister');
    expect(decideRegistration({ ...base, activeAlerts: [], isRegistered: true, storedIntervalMinutes: 120 })).toBe('unregister');
    expect(decideRegistration({ ...base, activeAlerts: [], isRegistered: false, storedIntervalMinutes: null })).toBe('none');
  });
});

describe('timeAgo', () => {
  const now = Date.UTC(2026, 11, 8, 12, 0, 0);
  const min = 60_000;

  it('menos de un minuto (o en el futuro por reloj desajustado) es "ahora"', () => {
    expect(timeAgo(now, now)).toEqual({ unit: 'justNow' });
    expect(timeAgo(now - 59_999, now)).toEqual({ unit: 'justNow' });
    expect(timeAgo(now + 5 * min, now)).toEqual({ unit: 'justNow' });
  });

  it('minutos, horas y días redondeando hacia abajo', () => {
    expect(timeAgo(now - min, now)).toEqual({ unit: 'minutes', count: 1 });
    expect(timeAgo(now - 59 * min, now)).toEqual({ unit: 'minutes', count: 59 });
    expect(timeAgo(now - 60 * min, now)).toEqual({ unit: 'hours', count: 1 });
    expect(timeAgo(now - (3 * 60 + 59) * min, now)).toEqual({ unit: 'hours', count: 3 });
    expect(timeAgo(now - 23 * 60 * min - 59 * min, now)).toEqual({ unit: 'hours', count: 23 });
    expect(timeAgo(now - 24 * 60 * min, now)).toEqual({ unit: 'days', count: 1 });
    expect(timeAgo(now - 5 * 24 * 60 * min, now)).toEqual({ unit: 'days', count: 5 });
  });
});
