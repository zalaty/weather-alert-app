import i18next from 'i18next';
import de from '../i18n/locales/de.json';
import en from '../i18n/locales/en.json';
import es419 from '../i18n/locales/es-419.json';
import es from '../i18n/locales/es.json';
import fr from '../i18n/locales/fr.json';
import itLocale from '../i18n/locales/it.json';
import pl from '../i18n/locales/pl.json';
import ptBR from '../i18n/locales/pt-BR.json';
import tr from '../i18n/locales/tr.json';
import { AlertTextKind, alertTextKey, groupedTitleKey, notificationPlace } from '../utils/alertNotificationText';

const LOCALES = { es, 'es-419': es419, en, 'pt-BR': ptBR, fr, de, it: itLocale, pl, tr } as const;
const LANGS = Object.keys(LOCALES) as (keyof typeof LOCALES)[];
const PLACEHOLDERS = LANGS.map((l) => LOCALES[l].weather.defaultLocation);

const t = i18next.createInstance();
beforeAll(async () => {
  await t.init({
    resources: Object.fromEntries(LANGS.map((l) => [l, { translation: LOCALES[l] }])),
    lng: 'es',
    fallbackLng: false,
    interpolation: { escapeValue: false },
  });
});

describe('notificationPlace', () => {
  it('devuelve el nombre real, sin espacios sobrantes', () => {
    expect(notificationPlace('Chiclana de la Frontera', PLACEHOLDERS)).toBe('Chiclana de la Frontera');
    expect(notificationPlace('  Chiclana ', PLACEHOLDERS)).toBe('Chiclana');
  });

  it('sin nombre, o con el texto por defecto de cualquier idioma, no hay lugar', () => {
    expect(notificationPlace(undefined, PLACEHOLDERS)).toBeUndefined();
    expect(notificationPlace(null, PLACEHOLDERS)).toBeUndefined();
    expect(notificationPlace('   ', PLACEHOLDERS)).toBeUndefined();
    for (const p of PLACEHOLDERS) expect(notificationPlace(p, PLACEHOLDERS)).toBeUndefined();
    expect(notificationPlace('tu ubicación', PLACEHOLDERS)).toBeUndefined();
  });
});

describe('alertTextKey', () => {
  it('compone la clave según tipo, momento y lugar', () => {
    expect(alertTextKey('rain', false, false)).toBe('alerts.notifications.rainForecast');
    expect(alertTextKey('rain', false, true)).toBe('alerts.notifications.rainForecastAtPlace');
    expect(alertTextKey('wind', true, false)).toBe('alerts.notifications.windNow');
    expect(alertTextKey('temp', true, true)).toBe('alerts.notifications.tempNowAtPlace');
    expect(groupedTitleKey(false)).toBe('alerts.notifications.groupedTitle');
    expect(groupedTitleKey(true)).toBe('alerts.notifications.groupedTitleAtPlace');
  });
});

describe('textos de notificación en los 9 idiomas', () => {
  const kinds: AlertTextKind[] = ['rain', 'wind', 'temp'];
  const params = { value: '42', time: '17:00', place: 'Chiclana' };

  for (const lng of LANGS) {
    for (const kind of kinds) {
      for (const inProgress of [false, true]) {
        it(`${lng} ${kind} ${inProgress ? 'ahora' : 'previsto'}`, () => {
          const withPlace = t.t(alertTextKey(kind, inProgress, true), { ...params, lng });
          const without = t.t(alertTextKey(kind, inProgress, false), { ...params, lng });

          // Las claves existen (si faltara, i18next devolvería la propia clave)
          expect(withPlace).not.toMatch(/alerts\.notifications/);
          expect(without).not.toMatch(/alerts\.notifications/);
          // Todo interpolado
          for (const text of [withPlace, without]) {
            expect(text).not.toMatch(/\{\{|\}\}|undefined/);
            expect(text).toContain('42');
            if (!inProgress) expect(text).toContain('17:00');
          }
          // Con lugar lo menciona; sin lugar no queda nada colgando
          expect(withPlace).toContain('Chiclana');
          expect(without).not.toContain('Chiclana');
          expect(without).not.toMatch(/\s(en|in|em|a|à|w)\s*[(:,]?\s*$/i);
          expect(without).not.toMatch(/\s(en|in|em|a|à)\s*\(/i);
        });
      }
    }
  }

  for (const lng of LANGS) {
    it(`${lng} título agrupado`, () => {
      const withPlace = t.t(groupedTitleKey(true), { count: 2, place: 'Chiclana', lng });
      const without = t.t(groupedTitleKey(false), { count: 2, lng });
      for (const text of [withPlace, without]) {
        expect(text).not.toMatch(/alerts\.notifications|\{\{|\}\}|undefined/);
        expect(text).toContain('2');
      }
      expect(withPlace).toContain('Chiclana');
      expect(without).not.toContain('Chiclana');
      // Sin lugar, el título es exactamente el de siempre
      expect(without).toBe(LOCALES[lng].alerts.notifications.groupedTitle.replace('{{count}}', '2'));
    });
  }

  it('ejemplos concretos', () => {
    expect(t.t(groupedTitleKey(true), { count: 2, place: 'Chiclana', lng: 'es' })).toBe('⚠️ 2 alertas activadas en Chiclana');
    expect(t.t(groupedTitleKey(true), { count: 3, place: 'Chiclana', lng: 'pl' })).toBe('⚠️ Aktywowano 3 alerty (Chiclana)');
    expect(t.t(groupedTitleKey(true), { count: 2, place: 'Chiclana', lng: 'tr' })).toBe('⚠️ Chiclana: 2 uyarı tetiklendi');
    expect(t.t('alerts.notifications.rainForecastAtPlace', { ...params, value: '80', lng: 'es' }))
      .toBe('Lluvia prevista a las 17:00 en Chiclana (80 %)');
    expect(t.t('alerts.notifications.rainForecast', { ...params, value: '80', lng: 'es' }))
      .toBe('Lluvia prevista a las 17:00 (80 %)');
    expect(t.t('alerts.notifications.rainForecastAtPlace', { ...params, value: '80', lng: 'de' }))
      .toBe('Regen um 17:00 in Chiclana erwartet (80 %)');
    expect(t.t('alerts.notifications.rainForecastAtPlace', { ...params, value: '80', lng: 'tr' }))
      .toBe('Chiclana: saat 17:00 için yağmur bekleniyor (%80)');
  });
});
