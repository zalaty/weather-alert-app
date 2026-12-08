// Elección de la clave de i18n y del nombre de lugar para el texto de las notificaciones de alerta.
// Puro (sin i18n), para poder testearlo; el texto lo compone alertText() en services/alertScheduler.ts.

export type AlertTextKind = 'rain' | 'wind' | 'temp';

/**
 * Nombre de la ubicación apto para la notificación, o undefined si no hay uno real. Cuando falla la
 * geocodificación inversa, `weatherData.location` guarda el texto por defecto traducido ("Tu
 * ubicación", "Your location"...) en el idioma de aquel momento: eso no es un nombre de lugar y
 * daría "Lluvia prevista a las 17:00 en Tu ubicación".
 */
export function notificationPlace(
  name: string | null | undefined,
  placeholders: readonly string[]
): string | undefined {
  const trimmed = name?.trim();
  if (!trimmed) return undefined;
  const lower = trimmed.toLocaleLowerCase();
  if (placeholders.some((p) => p.trim().toLocaleLowerCase() === lower)) return undefined;
  return trimmed;
}

/**
 * Clave de `alerts.notifications.*`. Con lugar se usa una clave propia (`…AtPlace`), no un
 * " en {{place}}" pegado: la preposición y el orden de la frase cambian según el idioma.
 */
export function alertTextKey(kind: AlertTextKind, inProgress: boolean, hasPlace: boolean): string {
  return `alerts.notifications.${kind}${inProgress ? 'Now' : 'Forecast'}${hasPlace ? 'AtPlace' : ''}`;
}

/**
 * Título de la notificación agrupada (varias alertas a la vez). Con lugar, el nombre va una sola vez
 * aquí y las líneas del cuerpo usan el texto sin lugar.
 */
export function groupedTitleKey(hasPlace: boolean): string {
  return `alerts.notifications.groupedTitle${hasPlace ? 'AtPlace' : ''}`;
}
