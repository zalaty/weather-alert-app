# 🌤️ WeatherAlert — App de Tiempo Ultralocal con Alertas Inteligentes

> Documento de proyecto vivo. Se irá actualizando a medida que avancemos.  
> Última actualización: Julio 2026

---

## 🎯 Concepto

App de meteorología ultralocal para Android e iOS (React Native + Expo) que destaca por:
- Alertas de lluvia, viento, tormenta con 15-30 minutos de antelación
- Umbrales personalizables por el usuario ("avísame si llueve más de 5mm")
- Interfaz mínima, limpia y rápida (sin ruido)
- Modelo freemium con versión de pago clara y justa

---

## 📊 Validación de mercado

- Weather es la **2ª categoría con mayor crecimiento en Google Play** (abril 2025 – marzo 2026): +16% en descargas
- Uso diario garantizado → altísima retención natural
- Competidores actuales sobrecargados de funciones y anuncios → gap de UX clara

---

## 🔌 API de datos meteorológicos

### Elegida: Visual Crossing Weather API

| Criterio | Detalle |
|---|---|
| Precio free tier | ✅ Gratuito hasta 1.000 registros/día |
| Uso comercial | ✅ Permitido en el free tier |
| Sin tarjeta crédito para empezar | ✅ |
| Datos disponibles | Temperatura, precipitación, viento, humedad, UV, alertas severas |
| Cobertura | Global |
| Documentación | https://www.visualcrossing.com/weather-api/ |

**Estrategia de uso eficiente:**
- Cachear datos en el dispositivo (AsyncStorage) para minimizar llamadas
- Actualizar cada 30-60 minutos en background, no en cada apertura
- 1.000 llamadas/día = suficiente para miles de usuarios activos con caché bien implementado

**Plan de escalado:**
- Free tier → hasta llegar a volumen significativo
- Pay-as-you-go: $0,0001 por registro (muy barato)
- Plan mensual cuando haya ingresos de la versión premium

---

## 📱 Stack tecnológico

| Componente | Tecnología |
|---|---|
| Framework | React Native + Expo (SDK 52+) |
| Lenguaje | TypeScript |
| Navegación | Expo Router |
| Estado global | Zustand |
| Almacenamiento local | expo-secure-store + AsyncStorage |
| Notificaciones push | expo-notifications |
| Geolocalización | expo-location |
| UI | NativeWind (Tailwind para RN) + componentes propios |
| API tiempo | Visual Crossing Weather API |
| Backend (futuro) | Ninguno en MVP — 100% client-side |

---

## 💡 Features — MVP (Versión gratuita)

- [ ] Tiempo actual en ubicación del usuario (temperatura, lluvia, viento, sensación térmica)
- [ ] Previsión horaria (próximas 24h)
- [ ] Previsión diaria (7 días)
- [ ] **1 alerta personalizable** (ej: "avísame si va a llover")
- [ ] Widget de pantalla de inicio (básico)
- [ ] Soporte de unidades métricas/imperiales
- [ ] Modo oscuro automático

## 💎 Features — Versión Premium (2,99€/mes o 19,99€/año)

- [ ] **Alertas ilimitadas** con umbrales personalizados
  - Lluvia: "más de X mm en próxima hora"
  - Viento: "más de X km/h"
  - Temperatura: "por debajo de X grados"
  - Tormenta eléctrica: alerta inmediata
- [ ] Múltiples ubicaciones guardadas
- [ ] Widget avanzado con más datos
- [ ] Sin anuncios
- [ ] Previsión extendida (15 días)
- [ ] Datos de calidad del aire (AQI)
- [ ] Notificaciones de lluvia inminente (15 min antes)

---

## 🎨 Diseño y UX

### Filosofía de diseño
- **Menos es más**: solo la info que necesitas de un vistazo
- Carga en < 1 segundo (datos cacheados)
- Animaciones suaves, no intrusivas
- Tipografía grande y legible

### Paleta de colores (provisional)
- Fondo claro: `#F0F4FF` (azul muy suave)
- Fondo oscuro: `#0D1117`
- Acento: `#4A90E2` (azul cielo)
- Lluvia: `#5B8DB8`
- Sol: `#F5A623`
- Tormenta: `#6B48A3`

### Pantallas principales
1. **Home** — Tiempo actual + resumen del día
2. **Forecast** — Previsión horaria y semanal
3. **Alerts** — Gestión de alertas personalizadas (freemium)
4. **Settings** — Unidades, ubicaciones, preferencias

---

## 💰 Modelo de negocio

### Freemium
- App gratuita con 1 alerta → conversión natural cuando el usuario quiere más
- Sin agresividad: no popups molestos, solo un banner sutil en la pantalla de alertas

### Precio premium
- Mensual: **2,99€/mes**
- Anual: **19,99€/año** (equivale a 1,67€/mes — ahorro del 44%)
- Prueba gratuita: 7 días

### Proyección conservadora
| Usuarios activos | Conversión 3% | Ingreso mensual (2,99€) |
|---|---|---|
| 1.000 | 30 | ~90€ |
| 10.000 | 300 | ~900€ |
| 50.000 | 1.500 | ~4.500€ |

---

## 🗓️ Roadmap

### Fase 1 — MVP (4-5 semanas)
- Semana 1: Setup proyecto, integración API, pantalla home
- Semana 2: Previsión horaria y semanal, geolocalización
- Semana 3: Sistema de alertas + expo-notifications
- Semana 4: Widget básico, pulido de UI/UX
- Semana 5: Testing, ASO (App Store Optimization), subida a tiendas

### Fase 2 — Monetización (semana 5-6)
- Integración RevenueCat para gestión de suscripciones
- Paywall en pantalla de alertas
- Analytics básico (Mixpanel o PostHog)

### Fase 3 — Crecimiento (mes 2+)
- Múltiples ubicaciones
- Mejora de algoritmo de alertas
- Integración de calidad del aire
- Valoraciones y reviews (prompting inteligente)

---

## 📂 Estructura del proyecto (provisional)

```
weather-alert-app/
├── app/                    # Expo Router
│   ├── (tabs)/
│   │   ├── index.tsx       # Home
│   │   ├── forecast.tsx    # Previsión
│   │   ├── alerts.tsx      # Alertas
│   │   └── settings.tsx    # Ajustes
│   └── _layout.tsx
├── components/
│   ├── weather/
│   │   ├── CurrentWeather.tsx
│   │   ├── HourlyForecast.tsx
│   │   └── DailyForecast.tsx
│   └── ui/
├── services/
│   ├── weatherApi.ts       # Visual Crossing integration
│   ├── notifications.ts    # Expo notifications
│   └── location.ts         # Expo location
├── store/
│   └── weatherStore.ts     # Zustand state
├── hooks/
│   └── useWeather.ts
└── constants/
    └── theme.ts
```

---

## 🔗 Referencias y recursos

- Visual Crossing API docs: https://www.visualcrossing.com/weather-api/
- Expo Notifications: https://docs.expo.dev/push-notifications/overview/
- Expo Location: https://docs.expo.dev/versions/latest/sdk/location/
- RevenueCat (suscripciones): https://www.revenuecat.com/
- NativeWind: https://www.nativewind.dev/

---

## 📝 Notas y decisiones tomadas

- **2026-05-18**: Se elige Visual Crossing como API meteorológica por ser gratuita para uso comercial (hasta 1.000 req/día). Open-Meteo descartada para uso comercial al requerir auto-hosting.
- **2026-05-18**: Stack definido: Expo + TypeScript + Zustand + NativeWind + Visual Crossing + RevenueCat.
- **2026-05-18**: Modelo freemium con 1 alerta gratuita → conversión natural a premium.
- **2026-07-12**: App ya publicada en Google Play (v1.1.0) con Home, Forecast, Alerts, Settings, push notifications e icono completos. Se define roadmap de mejoras post-lanzamiento (ver sección siguiente). Implementación técnica pasa a hacerse en Claude Code (VS Code, conectado al repo real); este documento y el chat de Claude.ai se usan para planificación y decisiones de alto nivel.

---

## 🚀 Roadmap de mejoras post-lanzamiento

Orden de implementación acordado, pensado para minimizar retrabajo (features base antes que features que dependen de ellas):

### Fase 1 — Internacionalización (i18n) ✅ COMPLETADA (2026-07-12)
- Librería: `i18next` + `react-i18next` + `expo-localization`
- Idiomas implementados: `es` (neutro), `es-419` (Latinoamérica), `en`
- Infraestructura en `i18n/index.ts` + `i18n/locales/{es,es-419,en}.json`; detección de idioma por región del dispositivo, persistencia en AsyncStorage, gate de carga en `app/_layout.tsx` para evitar parpadeos
- Migración completa de strings en las 4 pantallas, `useWeather.ts` y `weatherApi.ts`; matices reales entre variantes (es-419 "clima" vs es "tiempo", "Pronóstico" vs "Previsión"), condiciones meteorológicas y direcciones de viento traducidas, fechas localizadas con `Intl`
- Selector de idioma en Ajustes (autónimos), persistente, dispara refetch del tiempo para que Visual Crossing + Nominatim devuelvan descripciones en el idioma correcto
- Verificado con `tsc --noEmit`, bundle de Metro y prueba manual en iPhone 12 vía Expo Go: los textos cambian correctamente al alternar idioma en Ajustes
- Confirmado (2026-07-12): los strings de notificaciones también están migrados. `services/notifications.ts` es un wrapper genérico sin texto propio; los títulos/cuerpos se generan en `hooks/useWeather.ts` (`checkAndNotify`, vía `i18n.t()` directo por estar fuera del árbol de React) y `app/(tabs)/alerts.tsx` (`triggerNotificationIfNeeded`, vía hook `useTranslation()`), ambos usando las claves `alerts.notifications.*`. Fase 1 cerrada sin cabos sueltos
- Limpieza aparte durante esta fase: `App.tsx` e `index.ts` en la raíz identificados como plantilla Expo no usada (entrada real vía `expo-router/entry`) y eliminados con `git rm` (verificado: nada los importaba salvo entre sí; `tsc --noEmit` y bundle de Metro limpios tras el borrado). **Ojo (2026-12-08)**: desde la 1.5.0 vuelve a existir un `index.ts` en la raíz, y ese **sí es el punto de entrada real y necesario** (ver Release 1.5.0); no tiene nada que ver con el de la plantilla que se borró aquí. Los paquetes `@radix-ui/*` vistos en `node_modules` **no son huérfanos**: son dependencia transitiva legítima de `expo-router` (vía `react-tabs`/`react-slot` para su soporte web); no están en `package.json` porque no son dependencia directa del proyecto, y el lockfile está consistente (verificado con `npm ls` y `npm install --dry-run`). No requieren ninguna acción

### Fase 2 — Analytics ✅ COMPLETADA (2026-07-15)
- Herramienta: **PostHog** (Cloud EU, `eu.i.posthog.com`), vía `posthog-react-native`
- `services/analytics.ts`: cliente singleton (mismo patrón que `weatherApi.ts`/`notifications.ts`), key/host desde `EXPO_PUBLIC_POSTHOG_API_KEY`/`EXPO_PUBLIC_POSTHOG_HOST`, fallback no-op silencioso si falta la key. `captureAppLifecycleEvents: false` porque `app_opened` se trackea a mano para mantener naming consistente
- Eventos implementados y verificados en Activity de PostHog: `app_opened`, `screen_view` (con propiedad `screen_name`, confirmada en las properties del evento — home/forecast/alerts/settings vía `ScreenViewTracker` + `usePathname()` de expo-router en `app/_layout.tsx`), `language_changed` (en `setAppLanguage`), `alert_created`
- Confirmado en Activity de PostHog: `alert_limit_reached` se dispara correctamente al tocar el icono 🔒. Pendiente de verificación pasiva únicamente `alert_triggered` (requiere que se cumpla una condición meteorológica real; código ya implementado y compilando)
- Bug lateral encontrado y arreglado durante las pruebas: pantalla de Ajustes no hacía scroll (contenedor raíz era `View` con `flex: 1` dentro de `SafeAreaView`, recortando el overflow). Solución: `View` → `ScrollView`, y `content` de `flex: 1` a `flexGrow: 1`. Verificado en iPhone 12 vía Expo Go
- Pendiente (no bloqueante): actualizar política de privacidad (GitHub Pages) para mencionar recogida de datos de uso vía PostHog
- Nota de infraestructura: `CLAUDE.md` actualizado con instrucción de ejecutar `rm -rf .expo` tras cualquier cambio de dependencias, por un error recurrente falso de "Asset not found: assets/images/icon.png" causado por caché de Metro/Expo obsoleta (no relacionado con configuración real, confirmado en dos ocasiones)
- **Pendiente antes del release a producción**: añadir ficha de Play Store en inglés (Store Presence → Main store listing → traducción `en`, sin coste de EAS build) y publicar analytics + ficha en inglés en el mismo release, para tener datos de comportamiento desde el día 1 de la expansión a mercados angloparlantes

### Fase 3 — RevenueCat + paywall 🔶 EN PROGRESO (iniciada 2026-07-16)
- Integrar suscripciones y paywall en pantalla de Alerts antes de construir features premium nuevas; así cada feature premium a partir de aquí nace ya con su gate integrado
- Precios mantenidos según lo definido originalmente: 2,99€/mes o 19,99€/año, prueba gratuita 7 días
- Ubicación decidida para el paywall: trigger principal en el icono 🔒 de la pantalla Alerts (ya trackeado con `alert_limit_reached` en PostHog), trigger secundario un banner sutil en Settings — ambos abriendo el mismo componente de paywall, sin pantalla "Premium" dedicada por ahora
- Cuenta de RevenueCat creada (sin tarjeta bancaria, solo con email); app de Android añadida en su dashboard con el package `com.zalaty.weatheralertapp`, Public API key (`goog_...`) obtenida y añadida como `EXPO_PUBLIC_REVENUECAT_API_KEY_ANDROID`
- **Perfil de pagos de Google Play**: creado con datos personales (no empresa formal); tema fiscal de autónomo pospuesto conscientemente hasta que haya ingresos reales — pendiente de consulta con gestoría en su momento. Cuenta bancaria (IBAN) añadida y verificada vía micro-depósito
- **Bloqueador encontrado**: Play Console no permite crear productos de suscripción (botón "Create subscription" ausente, solo aparece "Upload a new APK") hasta que detecta un build que declare el permiso de facturación (`com.android.vending.BILLING`) — es decir, hay que integrar el SDK antes de poder crear los productos, invirtiendo el orden original previsto
- Base técnica de RevenueCat instalada: `react-native-purchases` vía `npx expo install`, `services/purchases.ts` (patrón singleton igual que `analytics.ts`), `initPurchases()` llamado en `app/_layout.tsx` tras PostHog. Solo base técnica — sin UI de paywall ni lógica de compra real todavía. El permiso de billing se añade automáticamente vía manifest merge de Gradle, sin tocar `app.json`
- **Importante**: `react-native-purchases` es módulo nativo real, no se puede probar en Expo Go — requiere build de EAS y prueba en build real
- **Release 1.2.0 (versionCode 12)** agrupó: base de RevenueCat + fixes de Fase 1/2 pendientes (versión hardcodeada en Ajustes → ahora lee `Constants.expoConfig?.version` dinámicamente; splash migrado al plugin `expo-splash-screen`, ya que la propiedad `splash` de nivel superior está deprecada en Expo; bug de búsqueda de ciudades duplicada en Nominatim; bug de "usar mi ubicación" no actualizando) + ficha de Play Store en inglés (en-US, título "Avisa: Weather & Rain Alerts") — todo enviado a revisión de Google el 2026-07-17
- **Lección de infraestructura importante**: las variables `EXPO_PUBLIC_*` nuevas (PostHog, RevenueCat) solo estaban en `.env` local (no versionado), por lo que el primer build 1.2.0 se compiló sin ellas — EAS Build no tiene acceso al `.env` local, hace falta configurarlas como **EAS Environment Variables** del proyecto (dashboard de expo.dev → Environment variables, o `eas env:create`). Se migraron las 4 variables (incluida la de Visual Crossing, que estaba mal configurada como "Secret" en vez de "Plain text" — ver nota técnica abajo) a Plain text con entornos development/preview/production, y se generó un segundo build con ellas ya incluidas
- **Nota técnica sobre visibilidad de EAS env vars**: las variables `EXPO_PUBLIC_*` deben usar visibilidad **"Plain text"**, nunca "Secret" — las de tipo "Secret" no se pueden leer con `eas env:pull` ni usarse con EAS Update (OTA), y su valor no se puede volver a ver una vez guardado (hay que borrar y recrear para cambiar tipo). No aportan seguridad real a algo que de todas formas se incrusta en el bundle cliente
- **Verificado en producción (2026-07-18)**: tras la publicación de 1.2.0, confirmado en dispositivo real que la ubicación ("usar mi ubicación") ya actualiza correctamente, la versión dinámica en Ajustes muestra 1.2.0, el splash screen ya no se ve alargado/feo (pendiente solo pulido estético del diseño del icono, no bug técnico), y PostHog recibe eventos reales de producción
- **Productos de suscripción creados y activos en Play Console (2026-07-18)**: `avisa_premium_monthly` (plan base `monthly`, 2,99€) y `avisa_premium_annual` (plan base `yearly` tras un primer intento fallido con ID `annual` que quedó atascado en "Monthly" por error de selección — el billing period no es editable tras crear el plan, así que ese plan quedó desactivado permanentemente sin más consecuencia, y se creó `yearly` como reemplazo correcto). Ambos planes base tienen oferta `free-trial-7d` (7 días, elegibilidad "Never had any subscription" para evitar que un usuario abuse probando primero el mensual y luego el anual gratis), y ambos marcados como "Backwards compatible" (plan base + oferta, ambas filas necesitan activarlo por separado vía menú de tres puntos)
- **Nota sobre precios e IVA**: Google Play trata el precio introducido (2,99€/19,99€) como base y **añade el IVA de cada país tax-inclusive por encima** (España 21% → usuario ve ~3,59€, no 2,99€ exactos). Existe la opción de fijar un precio final idéntico en todos los países vía el diálogo "Set prices", pero implicaría absorber el IVA dentro del margen y gestionar manualmente 174 países — decisión consciente de no hacerlo por ahora dado el volumen actual (Opción A: aceptar la variación de precio por país, estándar en la industria)
- Pendiente tras esto: Bloque 3 (Google Cloud service account + conexión Play Developer API a RevenueCat), luego entitlements/offerings en RevenueCat, y finalmente sí la UI del paywall y lógica de compra en código
- **Bloque 3 completado (2026-07-19)**: proyecto de Google Cloud creado (`avisa-revenuecat`), Google Play Android Developer API habilitada, cuenta de servicio `revenuecat-integration@avisa-revenuecat.iam.gserviceaccount.com` creada con clave JSON descargada, invitada en Play Console (Users and permissions) con permisos de lectura financiera y gestión de suscripciones. JSON subido a RevenueCat
  - **Paso adicional no anticipado inicialmente**: RevenueCat requiere además un topic de **Google Cloud Pub/Sub** para recibir notificaciones en tiempo real de compras/renovaciones/cancelaciones. Se creó el topic `play-store-notifications` en Pub/Sub, configurado en dos frentes distintos: (1) permiso de **Publisher** en el topic para la cuenta de sistema `google-play-developer-notifications@system.gserviceaccount.com` (para que Play Store pueda publicar eventos), y (2) rol de **Pub/Sub Editor** a nivel de proyecto para la propia cuenta de servicio `revenuecat-integration@...` (para que RevenueCat pueda leer/consumir esos eventos) — son dos cuentas de servicio distintas con roles distintos, fácil de confundir. El nombre completo del topic (`projects/avisa-revenuecat/topics/play-store-notifications`) se configuró también en Play Console → Monetization setup → Real-time developer notifications
  - Con esto, los 3 permisos requeridos por RevenueCat quedan en verde: leer catálogo de productos, leer catálogo de suscripciones/planes base, y validar compras de Google Play
- Siguiente paso: definir entitlements/offerings en el dashboard de RevenueCat, y después sí construir la UI del paywall y lógica de compra en código
- **Entitlements y Offerings configurados en RevenueCat (2026-07-22)**: productos importados automáticamente desde Play Console vía "Import Products" (sin rellenar IDs a mano, evitando errores tipográficos). Entitlement `premium` creado con ambos productos (`avisa_premium_monthly:monthly` y `avisa_premium_annual:yearly`) adjuntos — así cualquier plan comprado da el mismo acceso premium en código, sin distinguir mensual/anual a nivel de lógica de negocio
  - Offering `default` (creado automáticamente por RevenueCat) con 3 packages estándar: `$rc_monthly` → `avisa_premium_monthly:monthly`, `$rc_annual` → `avisa_premium_annual:yearly`, `$rc_lifetime` → sin producto de Play Store asignado (solo vinculado a Test Store, no se ofrece plan de pago único por ahora; se deja la estructura lista por si se decide ofrecer en el futuro)
  - Nota: cada package puede tener un producto vinculado por tienda/plataforma simultáneamente (Test Store + Google Play) — los packages `$rc_monthly`/`$rc_annual` mantienen también su producto de Test Store original, útil para simular compras sin transacciones reales más adelante
- **Siguiente paso**: construir la UI del paywall (trigger en icono 🔒 de Alerts + banner en Settings, según lo decidido) y la lógica de compra real en código usando `react-native-purchases`, ya con Entitlements/Offerings listos para consultar desde la app
- **Paywall y lógica de compra implementados en código (2026-07-22)**:
  - `services/purchases.ts` ampliado con `getCurrentOffering()`, `buyPackage()` (maneja éxito/cancelación/error), `getCustomerInfo()`, `isPremiumActive()`, listener de customerInfo, y `restorePurchases()` (resultado discriminado éxito/error; "sin compra que restaurar" cuenta como éxito con `isPremium: false`, no como error)
  - `hooks/useIsPremium.ts`: hook reactivo que refleja el estado premium en tiempo real vía el listener del SDK
  - `components/Paywall.tsx`: modal reutilizable, pinta dinámicamente los packages del offering (precio/nombre desde el `product`, nada hardcodeado), calcula % de ahorro del anual vs mensual
  - Triggers conectados: icono 🔒 + banner "Alertas ilimitadas" en `alerts.tsx` (oculto si premium), banner premium + botón "Restaurar compras" en `settings.tsx` (oculto si premium)
  - **Desbloqueo real del límite de alertas**: corrección importante durante la implementación — el límite de 1 alerta no vivía en `weatherStore.ts` (Zustand) como se asumía inicialmente, sino como estado local persistido directamente en `alerts.tsx` vía AsyncStorage. Se creó `services/alertsStorage.ts` centralizando el tipo `AlertType` y la persistencia como array `activeAlerts[]` (antes singular `activeAlert`), con migración de fallback a la key antigua para no perder la alerta ya configurada de usuarios existentes. `useWeather.ts` (`checkAndNotify`) actualizado para iterar sobre todas las alertas activas, no solo la primera
  - Tracking en PostHog: `purchase_completed`/`purchase_cancelled`/`purchase_failed` (con package_id/product_id/price/currency o error_code) y `purchases_restored` (con `found_active: true/false`)
  - i18n: claves nuevas bajo `paywall.*` y `settings.premiumBanner.*` en los 3 idiomas
  - Verificado: `tsc --noEmit` limpio y bundle compila sin errores
- **Pendiente antes de dar la Fase 3 por cerrada**: probar el flujo completo (compra mensual, compra anual, cancelación, restauración con y sin compra previa) en un build real de EAS — no se puede probar en Expo Go. Cuenta de Google (`david.salfor@gmail.com`) ya configurada como **License Tester** en Play Console (Settings → License testing, License response: RESPOND_NORMALLY) para poder probar compras sin cargos reales — nota: License testing no soporta Play Integrity API/protección automática, tenerlo en cuenta si el build de producción tiene esa protección activada
- **Bug de configuración encontrado y resuelto (2026-07-24)**: la lista de License Testing tenía el checkbox de la lista de emails sin marcar (aunque el email ya estuviera añadido dentro de la lista) — causaba que Play Store mostrara el flujo de compra real (tarjeta real, sin banner de "compra de prueba") en vez del modo test. Al marcar el checkbox y guardar en Settings → License testing, apareció correctamente el banner "Tarjeta de prueba: siempre se aprueba"
- **✅ FASE 3 VERIFICADA COMPLETA en build de Internal Testing (2026-07-24)**: probado en dispositivo real con compra de prueba (sin cargo real, confirmado por Google Play)
  - Compra del plan mensual completada sin error, con banner de "suscripción de prueba" visible
  - Desbloqueo real confirmado: tras comprar, se pueden crear múltiples alertas (antes limitado a 1), y las notificaciones se disparan correctamente para todas las alertas activas simultáneamente
  - Evento `purchase_completed` verificado en PostHog con todas las propiedades esperadas: `package_id: $rc_monthly`, `product_id: avisa_premium_monthly:monthly`, `price: 2.99`, `currency: EUR`
  - Botón "Restaurar compras" verificado correctamente oculto mientras el usuario es premium, y visible tras cancelar la suscripción de prueba
  - Camino "nada que restaurar" verificado: tras expirar la suscripción de prueba, restaurar compras devuelve correctamente el mensaje de que no hay compra activa (sin marcarlo como error)
  - **Siguiente paso**: promocionar este build de Internal Testing a producción (o generar uno nuevo si se han acumulado más cambios), y decidir cómo abordar Fase 4 (múltiples ubicaciones)

### Fase 4 — Ubicaciones guardadas (alcance reducido) 🔶 EN PROGRESO (iniciada 2026-07-27)
- **Decisión de alcance (2026-07-27)**: planteada la duda de si "múltiples ubicaciones con alertas independientes" (alcance original) tiene demanda real — la gente suele consultar el tiempo de otro sitio puntualmente, pero no necesariamente quiere gestionar alertas activas en varias zonas. Dado el cuello de botella actual (muy pocas descargas, no falta de features), se decide **simplificar**: guardar y cambiar entre ubicaciones queda, pero las alertas se quedan fuera del alcance
- Especificación final:
  - Usuarios gratuitos: sin cambios (ubicación GPS o búsqueda puntual de ciudad, sin guardar lista)
  - Usuarios premium: hasta 5 ubicaciones guardadas (reutilizando el buscador de Nominatim ya existente), con selector desplegable en Home para cambiar entre ellas
  - **Las alertas siguen atadas únicamente a la ubicación GPS actual** — sin cambios en `alertsStorage.ts`/`useWeather.ts`, evitando tocar el sistema ya verificado en Fase 3
  - Gate premium con el mismo patrón que alertas: `useIsPremium()` + paywall al intentar guardar una 2ª ubicación siendo free
- Primer caso real para validar el paywall end-to-end con una feature premium distinta al límite de alertas
- **Implementado (2026-07-28)**: `services/savedLocationsStorage.ts` (AsyncStorage, mismo patrón que `alertsStorage.ts`), `components/SavedLocationsSheet.tsx` (modal con lista, guardar ubicación actual, eliminar), icono 📌 en Home junto al buscador. Cambiar de ubicación reutiliza `searchAndLoadCity()` de `useWeather.ts` sin modificarlo, así que Forecast se sincroniza automáticamente. Claves i18n añadidas en los 9 idiomas de una sola pasada
- **Dos bugs encontrados y corregidos durante las pruebas**:
  1. Gating no abría el Paywall al alcanzar el límite free (1 ubicación) — se quedaba sin feedback. Causa: `SavedLocationsSheet` y `Paywall` llegaban a estar ambos `visible=true` simultáneamente
  2. Cambiar de ubicación guardada y visitar Forecast dejaba la app completamente congelada — mismo origen que el bug anterior (dos `Modal` nativos de Android compitiendo por el layer de renderizado). Fix: cerrar el sheet (`setSheetVisible(false)`) antes de abrir el paywall, en el mismo handler síncrono, para que React batchee ambas actualizaciones sin llegar a montar los dos modales visibles a la vez
- **✅ FASE 4 VERIFICADA COMPLETA en build de Internal Testing (build 18, 2026-07-28)**: gating free→premium funcionando (paywall se abre correctamente), límite de 5 ubicaciones premium respetado, cambio entre ubicaciones + Forecast sin congelarse, eliminar ubicación, y persistencia tras cerrar/reabrir la app — todo confirmado en dispositivo real
- **Nota sobre el aviso de R8 en Play Console**: se investigó por qué seguía apareciendo pese a haberlo activado — resultó que el build 12 (el que llegó a producción) nunca tuvo R8, ya que el commit de activación se hizo 3.5h después de generarlo; el primer build con R8 real fue el 15. Play Console evalúa la release pública en Producción, no los builds de Internal Testing, así que el aviso es correcto hasta que se promocione un build con R8 a producción
- **Siguiente paso**: promocionar el build 18 (Fase 4 + fixes + R8 real) a Producción — resuelve el roadmap de Fase 4 y el aviso de R8 a la vez

### Fase 5 — Alertas mejoradas 🔶 EN PROGRESO (iniciada 2026-07-30)
- Alcance original: alerta de lluvia inminente (15 min antes), alertas por franja horaria, agrupación de notificaciones, historial de alertas disparadas
- **Auditoría previa (2026-07-30)**: antes de implementar, se auditó el estado real del proyecto. Hallazgos clave:
  - `checkAndNotify` es 100% foreground — no existe ningún mecanismo de background fetch (`expo-background-fetch`/`expo-task-manager`), nada se comprueba con la app cerrada
  - `weatherApi.ts` pide `include=current,hours,days` a Visual Crossing, sin `minutely` — la granularidad de minuto existe en la API pero no se está usando, y no está confirmado si el plan free la cubre sin coste adicional en registros
- **Decisión de alcance**: dado que "lluvia inminente" requeriría background fetch (módulo nativo nuevo, build de EAS, comportamiento no garantizado por Doze/App Standby de Android) *y* resolver el coste/disponibilidad de `minutely` en Visual Crossing — dos inversiones grandes e inciertas — se decide **posponerla** y construir primero las 3 sub-features que no dependen de ninguna capacidad nueva
- **✅ Completado (2026-07-30)**: agrupación de notificaciones, historial de alertas disparadas (gate premium: 5 entradas para free, 100 para premium), y franja horaria global "no molestar"
  - `services/alertEngine.ts` (nuevo): motor compartido que unifica la lógica que antes estaba duplicada entre `useWeather.ts` y `alerts.tsx` — evita que ambos caminos diverjan en el futuro
  - `checkAndNotify` usa el motor con `respectDoNotDisturb: true`; el switch instantáneo en `alerts.tsx` lo usa con `respectDoNotDisturb: false` (feedback directo a una acción del usuario no debe silenciarse, a diferencia de una comprobación proactiva)
  - `AlertHistorySheet.tsx` (nuevo, mismo patrón que `SavedLocationsSheet`/`Paywall`, incluyendo el fix ya conocido de cerrar el sheet antes de abrir el paywall)
  - Verificado en dispositivo: franja horaria cruzando medianoche, agrupación de varias alertas en una notificación, límite free/premium del historial, y feedback instantáneo ignorando "no molestar" correctamente
- **Pendiente / pospuesto**: lluvia inminente (15 min antes) — retomar solo si se decide invertir en background fetch (previsiblemente junto con el development build que ya hace falta para probar notificaciones push completas) y se confirma el coste real de `minutely` en Visual Crossing

### Fase 6 — Datos premium adicionales 🔶 EN PROGRESO (iniciada 2026-08-04)
- Calidad del aire (AQI)
- Mapa de radar de lluvia (valorar RainViewer u otra API si Visual Crossing no lo cubre)
- Bloque técnico separado por requerir APIs adicionales
- **Verificación técnica previa (2026-08-04)**: confirmado que Visual Crossing ya incluye AQI (US e Europa) + desglose de contaminantes (PM2.5, PM10, O3, NO2...) vía el parámetro `elements=`, sin API ni key nueva, y **sin coste extra** en `queryCost` (verificado con llamada real, sigue en 1). Para el radar: RainViewer es gratuita sin key para uso pequeño/personal (sin SLA, no pensada para alto volumen comercial — revisar si compensa cambiar a una alternativa de pago si la app crece mucho), pero requiere una librería de mapas nativa (`react-native-maps` o similar) — módulo nativo nuevo, no probable en Expo Go, necesita build de EAS. Se decide separar: AQI primero (bajo riesgo, reutiliza stack actual), radar como pieza aparte posterior
- **✅ AQI completado (2026-08-04)**: `weatherApi.ts` ahora expone `airQuality` en `current`, cada `hours[]` y cada `days[]` (inicialmente solo se parseaba en `current`, corregido). `utils/airQuality.ts` con las 6 categorías EPA + mapeo a 3 colores de severidad
- **Iteración de diseño real — no todo salió bien a la primera**:
  - Primer intento: selector de pestañas (Tiempo/Viento/Aire) reemplazando la tarjeta principal de Home — **rechazado tras probarlo**: la tarjeta principal no tenía problema real de saturación, y el cambio no aportaba
  - Ajuste: Home revertida a su forma original (tarjeta principal + `statsRow` de 4 datos sin cambios), con `AirQualityCard` añadida como tarjeta **independiente** debajo (candado 🔒 + "Toca para desbloquear" si no premium, abre `Paywall` existente al tocar)
  - Las tarjetas de "Próximas horas" en Home pasan a ser tocables → abren `HourDetailSheet` (modal, mismo patrón que `SavedLocationsSheet`) con viento, sensación, humedad, lluvia y UV de esa hora concreta
  - **El problema real de saturación de información estaba en Forecast**, no en Home (cada fila mezclaba hora, sol/luna, viento, sensación, humedad, temperatura). Ahí sí se aplicó el patrón de selector: `MetricSelector` (extraído del componente de pestañas original) arriba de las listas, controla qué segunda línea muestra cada fila (Tiempo/Viento/Aire) tanto en horas como en días. Aire gateado premium igual que en Home. Cada fila de horas es tocable y se expande en acordeón con el detalle completo (los días ya tenían acordeón previo, sin cambios ahí)
  - AQI en días fuera del horizonte de pronóstico de 5 días se muestra como "—" en vez de romper el layout
  - Deduplicación oportunista durante la implementación: `getWindDirection`, `getWeatherEmoji` y `translateCondition` estaban duplicados entre `index.tsx`/`forecast.tsx`; extraídos a `utils/` compartidos al aparecer un tercer consumidor (`HourDetailSheet`)
  - Fix menor de seguimiento: la tarjeta de Viento del `statsRow` en Home no mostraba dirección (solo velocidad) — confirmado por `git diff` que era limitación preexistente, no regresión de esta sesión. Añadida como segunda línea compacta (`NE`, `SO`...) bajo el valor
  - Verificado en dispositivo: layout de tarjetas, `HourDetailSheet` sin chocar con otros modales, `AirQualityCard` con y sin premium, `MetricSelector` en Forecast, acordeón de horas con varias filas abiertas, caso "—" de AQI fuera de rango
- **Pendiente**: radar de lluvia (RainViewer + librería de mapas nativa) — queda como siguiente pieza de esta fase, requiere su propio ciclo de build de EAS para probar
- **✅ Radar de lluvia completado (2026-08-09)**: se descartó `react-native-maps` para evitar la necesidad de una cuenta de facturación de Google Cloud (requisito obligatorio de Google Maps Platform incluso dentro del nivel gratuito). En su lugar: `react-native-webview` (sí compatible con Expo Go, a diferencia de `react-native-purchases`) cargando un HTML autocontenido con **Leaflet.js** (CDN) + mapa base **OpenStreetMap** (gratuito, sin key) + teselas de **RainViewer** (gratuito, sin key, sin SLA — mismo caveat de volumen que AQI... revisar si crece mucho el uso)
  - `services/radarHtml.ts`: HTML generado como string, `L.circleMarker` en vez de icono de imagen (evita el problema clásico de rutas de iconos de Leaflet en WebView sin bundler), zoom inicial y `maxNativeZoom` en 7 (límite real de las teselas de RainViewer), 8 fotogramas (~70 min) con animación por `setInterval` y botón ▶/⏸, atribución de OSM (obligatoria) y RainViewer visibles
  - `app/radar.tsx`: primera ruta del proyecto fuera de `(tabs)/`, recibe `lat`/`lon` por params de `expo-router` en vez de acoplarse a `useWeather()`
  - `RainRadarCard.tsx` en Home, mismo patrón premium que `AirQualityCard` (🔒 + `Paywall`)
  - Verificado en dispositivo (Expo Go, sin necesitar build de EAS): mapa base, teselas de radar, marcador, animación, atribución, navegación de vuelta — todo correcto
  - **✅ FASE 6 COMPLETA (2026-08-09)**: AQI + radar de lluvia, ambas piezas premium construidas, verificadas y listas para producción

### Release 1.3.0 — mantenimiento + mejoras ✅ PUBLICADA EN PRODUCCIÓN (2026-11-15)
- **Seguridad (aviso de PostHog, 2026-11-03)**: 8 certificados intermedios de eMudhra comprometidos; OkHttp 4.12.1 los bloquea dentro del cliente. Analizado: usamos `posthog-react-native` (solo JS, sin `@posthog/react-native-plugin`), así que PostHog no trae OkHttp propio — el tráfico va por el `fetch` de React Native. Gradle resolvía **4.12.0** (RN 4.9.2, `expo-file-system` 4.9.2, `coil-network-okhttp` 4.12.0 vía `react-native-screens`). Fix: config plugin local `plugins/withOkHttpVersion.js` que fuerza 4.12.1 (verificado con `expo prebuild` que el `build.gradle` generado lo incluye). Protege todo el tráfico HTTP de la app, no solo PostHog
- **Bug — unidades no persistían**: elegir °F se perdía en cada arranque. Ahora se guarda (`services/weatherPersistence.ts`)
- **Arranque instantáneo**: se guarda el último tiempo obtenido por GPS y se pinta al abrir mientras se refresca por detrás (también sirve de respaldo sin conexión). Línea "Actualizado hace X min" en Home (avisa si no se pudo actualizar)
- **Avisos oficiales** (AEMET/MeteoAlarm/NWS vía `include=alerts` de Visual Crossing, verificado sin coste extra de `queryCost`): tarjeta en Home, gratuita para todos por ser información de seguridad, con nivel amarillo/naranja/rojo inferido del texto, expandible con descripción y enlace a la fuente. Eventos PostHog: `official_warnings_shown`, `official_warning_expanded`, `official_warning_link_opened`
- **Estético**: tarjeta principal de Home con degradado según condición y día/noche (`utils/weatherGradient.ts`, `expo-linear-gradient`), todos los tonos con contraste ≥ al azul anterior para el texto blanco
- **Modo oscuro automático activado** (estaba en el MVP pero desactivado de facto: `userInterfaceStyle: "light"` y barra de estado fija en oscuro, pese a existir `DarkTheme` completo). Cambios: `userInterfaceStyle: "automatic"` + `expo-system-ui` (necesario en Android), `StatusBar style="auto"`, splash con variante oscura (`#0D1117`), barra de pestañas migrada de `Colors` fijos a `theme`, fondo de navegación y pantalla de carga temáticos. Fixes de contraste: círculo de los interruptores (era `theme.card`, invisible en oscuro → blanco) y número del badge de AQI en oscuro (blanco sobre verde claro ~2,4:1 → texto oscuro, ≥5,8:1). El mapa del radar sigue claro (teselas OSM), decisión consciente
- Pospuesto a otra release: compartir previsión y prompt de valoración (Fase 8)
- **Publicada en producción el 2026-11-15**, incluyendo también las alertas con antelación (PR #17, sección siguiente)

### Alertas con antelación sobre la previsión horaria 🔶 IMPLEMENTADO, pendiente de prueba en dispositivo (2026-11-12)
- Publicado dentro de la release 1.3.0 (PR #17)
- **Qué cambia**: las alertas dejan de mirar solo el tiempo actual. En cada fetch correcto se recorre la previsión horaria de las próximas 24 h y, por cada alerta activa, se programa una **notificación local con fecha** 60 min antes (`LEAD_MINUTES`) de la primera hora que cruza el umbral. Al estar programada en el sistema, suena aunque la app esté cerrada. Sin dependencias nativas nuevas (solo `expo-notifications`), probable en Expo Go. Resuelve en parte lo pospuesto en Fase 5 sin background fetch
- **Auditoría previa**: nada de esto existía — `evaluateAlert` solo miraba `data.current`, `trigger: null` siempre, sin deduplicación (cada fetch re-notificaba y duplicaba el historial, también al cambiar idioma/unidades), sin tests. Dos bugs encontrados y corregidos de paso:
  - **Unidades**: los umbrales (°C, km/h) se comparaban contra el dato crudo aunque estuviera en °F/mph. Ahora los umbrales siguen guardándose en métrico y toda la conversión vive en `utils/alertUnits.ts`; pantalla de alertas, notificaciones e historial muestran la unidad del usuario
  - **Ubicación**: refrescar con una ciudad buscada/guardada en pantalla notificaba con los datos de esa ciudad, contra la decisión de Fase 4. Ahora el planificador solo acepta datos de GPS (el último de la sesión o el snapshot persistido)
- **Arquitectura**:
  - `services/alertEngine.ts`: solo funciones puras. `planAlerts(activeAlerts, thresholds, weatherData, units, now, options)` y `reconcileWithEpisodes()` (deduplicación)
  - `services/alertScheduler.ts` (nuevo): `replanAlerts()` = cancelar lo programado → planificar → deduplicar → reprogramar → historial + analytics. Llamadas en serie. Sustituye a `checkAndNotify`; también se llama desde `alerts.tsx` al cambiar alertas, umbrales o la franja "no molestar"
  - `services/notifications.ts`: `scheduleWeatherAlertAt(id, title, body, date)`, `cancelScheduledAlerts()` (solo ids con prefijo `avisa-alert-`), canal Android `weather-alerts` de importancia alta creado desde JS. No se pide el permiso de alarmas exactas (unos minutos de retraso son aceptables con 60 min de antelación)
  - `weatherApi.ts` pide además `datetimeEpoch` (verificado con llamada real: `queryCost` sigue en 1) y lo guarda como `epoch` en cada hora. Es la única fuente del instante absoluto: **sin respaldo por `timezone` + `Intl`**. Si los datos no lo traen (snapshot antiguo), no se replanifica y se espera al siguiente fetch
- **Reglas de negocio**:
  - Un aviso por tipo y por episodio (primera hora que cruza), no uno por hora. La hora en curso cuenta como aviso inmediato
  - **Episodio** = tramo continuo de horas que cruzan el umbral, tolerando huecos de hasta 2 h. Se guarda por tipo (`alertEpisodes` en AsyncStorage) con inicio, fin y hora de disparo. Un cruce pertenece al episodio guardado si empieza antes de su fin + 2 h. Así, lluvia de 9:00 a 15:00 avisada a las 8:00 no vuelve a avisar al replanificar a las 12:30, aunque el primer cruce sea ya la hora en curso
  - Deduplicación dentro del mismo episodio: si la hora de disparo ya pasó se considera entregado y no se repite; si no ha sonado se reprograma a la misma hora, nunca como inmediato (solo se adelanta si el episodio pasa a empezar antes)
  - Previsión inestable: si el cruce desaparece en un fetch, el aviso pendiente se cancela y el episodio queda marcado como "retirado" (`fireAt: null`), no como entregado. Si reaparece, se vuelve a programar sin contarlo como episodio nuevo: un solo aviso, una sola entrada de historial y un solo `alert_scheduled`
  - "No molestar" se evalúa con la hora del aviso, no con la actual, en este orden: (a) si la franja aún no ha empezado, el aviso se adelanta a 5 min antes de su inicio (`DND_ADVANCE_MINUTES`), con el texto normal y la hora del evento; (b) si ya estamos dentro, se programa para el final de la franja solo si el episodio sigue activo a esa hora (texto de "ahora"); (c) si no, queda silenciado y consta así en el historial
  - Avisos que coinciden en el mismo instante se agrupan en una notificación (`avisa-alert-group`)
  - Feedback al activar un interruptor: notificación inmediata con la previsión ("Lluvia prevista a las 17:00"), ignorando "no molestar"; si nada cruza el umbral en 24 h, no se notifica
  - Historial: la entrada se registra al programar, una vez por episodio, con la hora prevista del evento (campos opcionales nuevos `eventTime`, `episodeKey`, `units`; las entradas antiguas se siguen mostrando)
- **Permiso de notificaciones**: al activar un interruptor se pide siempre el permiso, haya o no algo que avisar en 24 h (evento `permission_result { granted }`). Si se deniega, la alerta queda activada y la pantalla muestra el aviso "Las notificaciones están desactivadas" con botón a los ajustes del sistema (`Linking.openSettings`); el mismo aviso aparece al entrar en la pantalla, o al volver a la app, si hay alertas activas sin permiso. El canal de Android se crea antes de pedir el permiso (en Android 13+ el diálogo puede no mostrarse sin un canal creado)
- El indicador "condición activa" de la pantalla de alertas no se muestra con una ciudad buscada/guardada en pantalla (esos datos no son los del GPS). La hora de los avisos se formatea con dos dígitos ("a las 01:00")
- **Analytics — cambio de naming de eventos**: `alert_triggered` **se elimina** (se quedaba sin emisor) y lo sustituye `alert_scheduled { alert_type, threshold, lead_minutes, immediate }`, una vez por episodio. Las consultas/dashboards de PostHog que usen `alert_triggered` dejan de recibir datos desde esta versión. Nuevo `paywall_viewed { source }` emitido dentro de `Paywall.tsx` (prop `source` obligatoria): `alerts_lock`, `alerts_banner`, `alerts_history`, `settings_banner`, `saved_locations`, `home_air_quality`, `forecast_air_quality`, `radar`
- **i18n**: claves `alerts.notifications.{rain,wind,temp}{Forecast,Now}` y `alerts.history.forecastFor` en los 9 idiomas, descripciones reescritas para dejar claro que se avisa con antelación; se eliminan las 4 claves `*Body` antiguas. Formato nominal en de/tr y `%` antes del número en tr. Las traducciones de pt-BR, fr, de, it, pl y tr no están revisadas por un hablante nativo
- **Tests**: primer runner del proyecto — `jest` + `jest-expo`, `npm test`. `__tests__/alertEngine.test.ts` cubre `planAlerts` (hoy, mañana cruzando medianoche, nada que avisar, inminente, hora en curso, los tres casos de "no molestar" incluida franja que cruza medianoche, imperiales, zona horaria de la ubicación ≠ dispositivo), la deduplicación, episodios continuos y previsión inestable. Workflow nuevo `.github/workflows/ci.yml`: `tsc --noEmit` + `npm test` en cada pull request (el de EAS no se ha tocado)
- **Limitaciones conocidas (inherentes a no tener background fetch)**: solo se programa lo que cae en las 24 h siguientes al último fetch; si la app no se abre en más de un día no hay avisos, y el texto programado refleja la previsión de ese último fetch. **Resuelto en la 1.5.0** con el refresco en segundo plano (ver Release 1.5.0)
- Verificado: `tsc --noEmit` limpio, 30 tests en verde (en local y en el CI, que va en UTC: la zona horaria de los tests se fija en `jest.globalSetup.js`), bundle de Android compila. **Pendiente**: prueba manual en dispositivo (Expo Go)
- `AGENTS.md` corregido: apuntaba a la documentación de Expo v55; el proyecto está en SDK 54

### Release 1.4.0 — Unidades unificadas + rediseño de Ajustes ✅ PUBLICADA EN PRODUCCIÓN (build 27, 2026-11-17)
- **Publicada en producción el 2026-11-17 como build 27 SIN los arreglos visuales de la PR #19**: el build se compiló desde `master` antes de fusionarla. Esos arreglos salen en la **1.4.1** (sección siguiente)
- **Versión 1.4.0** (`app.json`, 2026-11-15): contiene solo este bloque (PR #18: unidades en Previsión y rediseño de Ajustes). Las alertas con antelación (PR #17) ya salieron en la 1.3.0. El `versionCode` lo sigue incrementando EAS en remoto (`appVersionSource: remote` + `autoIncrement`), no se toca a mano
- **Bug de unidades en Previsión**: `forecast.tsx` mostraba "km/h" fijo (3 sitios: viento de día, de hora y panel expandido) aunque el dato llegara en mph. Ahora hay un único origen: `utils/units.ts` (`getUnitLabels(units) → { temp, wind, precip }`) + hook `hooks/useUnitLabels.ts`, usado en Previsión, Home (antes calculaba `unitLabel`/`windLabel` a mano) y `HourDetailSheet` (ya no recibe las etiquetas por props). `alertUnitLabel` de `utils/alertUnits.ts` también tira de ahí. En las listas compactas de Previsión la temperatura sigue como `°` sin letra (decisión consciente). `precip` (mm/in) existe en el helper pero hoy ninguna pantalla muestra cantidad de lluvia, solo probabilidad. Eliminado el campo `unit` de `constants/alertTypes.ts`, que nadie leía
- **Ajustes reorganizado**: banner premium (sin "umbrales personalizados", que son gratis; mismo arreglo en el subtítulo del paywall) o, si ya es premium, fila "Premium activo · Gestionar suscripción" (`managementURL` de RevenueCat, con la página de suscripciones de Google Play como respaldo) → **Preferencias** (unidades en un solo segmentado "°C · km/h | °F · mph", sustituye al interruptor "Sistema métrico" + sección "Temperatura", que eran dos controles para el mismo estado; idioma en hoja inferior `components/LanguageSheet.tsx`; apariencia Auto/Claro/Oscuro) → **Notificaciones** (estado del permiso, abre los ajustes del sistema, se refresca al volver a la app) → **Ayuda** (valorar en Play Store, comentarios por email con versión de app, sistema y modelo vía `expo-device`, política de privacidad, restaurar compras solo si no es premium) → pie "Avisa {versión} · Datos: Visual Crossing". Eliminada la tarjeta "Acerca de" y la fila "Actualización automática: cada 30 minutos", que no era cierta (es una caché de 30 min, no un refresco automático)
- **Idioma "Automático"**: borra la elección guardada y vuelve a `resolveDeviceLanguage()` (`setAutomaticLanguage()` en `i18n/index.ts`). Si el usuario cambia el idioma del sistema con la app abierta, se aplica en el siguiente arranque. `LANGUAGE_NAMES` (autónimos) pasa a `i18n/index.ts`
- **Apariencia**: `services/appearance.ts` (preferencia en AsyncStorage, clave `appearance`). "Auto" llama a `Appearance.setColorScheme(null)` y devuelve el control al sistema; Claro/Oscuro lo fijan también a nivel nativo. `useTheme` lee la preferencia además de `useColorScheme()`, y la barra de estado usa `light`/`dark` explícito en vez de `auto`. Para evitar el parpadeo al arrancar, `app/_layout.tsx` mantiene el splash nativo (`SplashScreen.preventAutoHideAsync`) hasta que idioma, unidades y apariencia están cargados
- Componentes nuevos: `components/ui/SegmentedControl.tsx` (`radiogroup`/`radio`; el activo se distingue por fondo, borde, ✓ y negrita, no solo por color). Filas de ≥ 48 dp, pulsables enteras, con `accessibilityRole`/`accessibilityLabel`; los textos largos saltan de línea en vez de recortarse
- **Analytics**: `settings_changed { setting, value }` para `units` y `appearance` (no para idioma: ya lo cuenta `language_changed`, que ahora añade `automatic: true|false`), `rate_app_tapped`, `feedback_tapped`. Se mantiene `purchases_restored`
- **i18n**: claves nuevas bajo `settings.*` (`sections`, `units`, `language`, `appearance`, `notifications`, `help`, `premiumActive`, `a11y`, `footer`) y `common.close` en los 9 idiomas; eliminadas `settings.units.{sectionTitle,metricLabel}`, `settings.temperature.*`, `settings.about.*`, `settings.language.sectionTitle` y `settings.premiumBanner.restoreCta`. Traducciones de pt-BR, fr, de, it, pl y tr sin revisar por hablante nativo
- Verificado: `tsc --noEmit` limpio, 36 tests en verde (nuevo `__tests__/units.test.ts`), bundle de Android compila. **Pendiente**: prueba manual en dispositivo; la apariencia fijada (splash, barra de navegación) y "Valorar" (`market://`) solo se pueden comprobar del todo en un build real

### Release 1.4.1 — Arreglos visuales ⛔ SE QUEDA EN INTERNAL TESTING (build 28, 2026-11-17)
- **No llega a producción**: Play bloqueó su promoción por las hardware features obligatorias (ver 1.4.2). Su contenido sale íntegro en la **1.4.2**
- **Versión 1.4.1** (`app.json`). Planteada como un build nuevo de la 1.4.0, pero la 1.4.0 (build 27) salió a producción sin estos arreglos (la PR #19 seguía abierta), así que se publican como **1.4.1** (patch). Rama `arreglos-visuales-140`, actualizada con `master` (PR #20) antes de fusionar
- Incluye además (2026-11-17):
  - **Pie de Ajustes con versión y build**: "Avisa 1.4.1 (28) · Datos: Visual Crossing", vía `expo-application` (`nativeApplicationVersion` + `nativeBuildVersion`). En Expo Go (`Constants.executionEnvironment === StoreClient`) solo la versión de `app.json`, porque los valores nativos serían los de Expo Go. Lógica en `utils/appVersion.ts` (`formatAppVersion`, con test). El email de "Enviar comentarios" lleva la misma etiqueta
  - **Amanecer y atardecer en Inicio** como HH:MM (salían "08:03:59"): `formatSunTime` se saca de `forecast.tsx` a `utils/time.ts` y lo usan las dos pantallas
  - **Builds solo bajo demanda**: el workflow de EAS ya no compila en cada push a `master` (ver "Cómo lanzar un build" más abajo)
  - Regla nueva en `CLAUDE.md`: todo build para Internal testing o producción lleva versión nueva en `app.json` (patch para arreglos, minor para funciones) y su entrada en este doc
- **Humedad**: `current.humidity` llegaba sin redondear ("98.9%"). Se redondea en `weatherApi.ts` y también al pintar en Inicio (cubre el snapshot guardado por versiones anteriores hasta el primer refetch)
- **Iconos coherentes**: 💧 = humedad, 🌂 = probabilidad de lluvia en toda la app. Corregida la cabecera del día de Previsión (usaba 💧 para la lluvia) y añadido 🌂 al % de las tarjetas "Próximas horas" de Inicio
- **Etiquetas de las tarjetas de Inicio**: `numberOfLines={1}` + `adjustsFontSizeToFit` + `minimumFontScale={0.7}`. Medido con Roboto a 11 sp sobre los 60 dp útiles de cada tarjeta a 360 dp: todas caben al 100 % salvo "Luftfeuchtigkeit" (77 dp, se quedaría en 8,6 sp y bajo el mínimo con la fuente del sistema agrandada) → en `de` la etiqueta pasa a **"Feuchte"** (también en `HourDetailSheet`, que usa la misma clave). La más justa del resto es "Wilgotność" (55 dp)
- **Flechas de Ajustes y avisos oficiales**: "↗"/"›" como texto se pintaban como emoji azul en Android. Ahora `Ionicons` (`open-outline` para lo que sale de la app, `chevron-forward` para lo que abre algo dentro) en `theme.textSecondary`; en `OfficialWarningsCard` el icono de "Más información" va en el color del nivel del aviso. `SettingsRow` recibe `trailing="chevron" | "external"` en vez del carácter
- **Lluvia en Inicio**: `currentConditions.precipprob` suele venir vacío. Ahora se usa la hora en curso de la previsión horaria: `utils/currentHour.ts` → `pickCurrentHour(hours, now)` (pura, por `epoch`/`datetimeEpoch`, independiente de la zona del dispositivo), con respaldo al valor actual si no hay hora que contenga `now` (snapshot sin `epoch`, datos de otro día). Test en `__tests__/currentHour.test.ts`
- **Calidad del aire — una sola escala (EE. UU.)**: `AirQualityCard` mostraba número y categoría de la escala de EE. UU. y debajo "European AQI: X" (otra escala, otro número). Se quita esa línea y se usa `aqiUs` en todas partes. El AQI de Inicio también sale ahora de la hora en curso (`pickCurrentHour`), así que coincide con la fila de esa hora en Previsión. `aqiEu` pasa a opcional (`undefined` si no viene, antes `?? 0`); no se muestra. Eliminada la clave `weatherDetails.airQuality.euAqi` de los 9 idiomas
- **Descripción del día**: no se muestra si repite el estado (ignorando mayúsculas, espacios y punto final; `isRedundantDescription` en `utils/weatherConditions.ts`)
- **Avisos oficiales agrupados**: con 2 o más, una sola tarjeta "N avisos oficiales" con el color del nivel más alto (`parseWarnings` ya los ordena por gravedad) y los nombres de los avisos; al desplegarla aparece cada aviso, a su vez desplegable. Con 1 aviso, sin cambios. `official_warning_expanded` lleva `grouped: true` al desplegar el resumen. Clave nueva `home.warnings.count_{one,other}` en los 9 idiomas, con `_few`/`_many` en polaco (sin revisión nativa en pt-BR, fr, de, it, pl, tr)
- **Plurales en Hermes**: i18next calcula el sufijo con `Intl.PluralRules`; si el motor no lo trae, cae a una regla que solo conoce one/other y el polaco saldría mal. `i18n/pluralRules.ts` instala un polyfill mínimo (sin dependencias) **solo si falta**, con las reglas CLDR de los 9 idiomas; `__tests__/pluralRules.test.ts` lo compara con el `Intl.PluralRules` real de Node (0–200 y decimales)
- Limitación preexistente detectada, no corregida (fuera de alcance): Inicio ("Próximas horas") y Previsión eligen la primera hora a mostrar con la hora del **dispositivo**; con una ciudad buscada en otra zona horaria la lista empieza en la hora equivocada. `pickCurrentHour` serviría para arreglarlo
- Verificado: `tsc --noEmit` limpio, 86 tests en verde (nuevo `__tests__/appVersion.test.ts`), bundle de Android compila. **Pendiente**: prueba manual en dispositivo del build de la 1.4.1

### Release 1.4.2 — Hardware features opcionales 🔶 BUILD LANZADO (2026-11-18)
- **Motivo**: Google Play bloqueó la promoción a producción de la 1.4.1 (28): *"Required hardware feature declarations are restricting your app's availability — android.hardware.screen.portrait affects Phone, Tablet, Desktop, and Android XR users"*
- **Auditoría** (`npx expo prebuild` en una carpeta temporal): el `AndroidManifest.xml` generado **no declaraba ningún `<uses-feature>`**. Las features que bloquean son **implícitas**, deducidas por Play/aapt y todas obligatorias:
  - `android.hardware.screen.portrait` ← `android:screenOrientation="portrait"` (de `"orientation": "portrait"` en `app.json`)
  - `android.hardware.location` ← `ACCESS_FINE_LOCATION`/`ACCESS_COARSE_LOCATION` (`location.gps`/`location.network` solo serían implícitas con targetSdk ≤ 20)
  - `android.hardware.touchscreen` ← Play la supone en toda app que no la declare
  - Ningún manifiesto de librería en `node_modules` declara `<uses-feature>`. Las dependencias de Maven (play-services-location, billing) y el manifiesto fusionado final no se pudieron revisar en local (sin SDK de Android ni Java); se confirma en Play Console al subir el AAB
- **Arreglo**: config plugin `plugins/withOptionalHardwareFeatures.js` (`withAndroidManifest`, mismo patrón que `withOkHttpVersion.js`, registrado en `plugins` de `app.json`) que declara con `android:required="false"`: `android.hardware.screen.portrait`, `android.hardware.location` y `android.hardware.location.gps` (esta última aunque hoy no sea implícita: cubre un cambio futuro). Idempotente (si ya existe la entrada, la fuerza a `false`). La ubicación es opcional de verdad: sin GPS la app funciona buscando ciudades por nombre
- **Se mantiene `"orientation": "portrait"`**: la app no rota. `required="false"` solo indica que no hace falta un dispositivo que *soporte* vertical
- **`android.hardware.touchscreen` NO se declara** (decisión de David, 2026-11-18): sigue siendo obligatoria por defecto
- **Versión 1.4.2** (patch): la 1.4.1 (28) se queda en Internal testing, y no se quieren dos builds con el mismo nombre de versión. Contiene todo lo de la 1.4.1 más este arreglo
- Verificado: prebuild ejecutado dos veces seguidas → el manifiesto contiene exactamente las 3 entradas `<uses-feature ... android:required="false"/>` (sin duplicados) y el activity sigue con `android:screenOrientation="portrait"`; `tsc --noEmit` limpio y tests en verde. **Pendiente**: confirmar en Play Console (al subir el AAB) que desaparece el bloqueo y que no queda ninguna otra feature obligatoria inesperada

### Release 1.5.0 — Refresco en segundo plano 🔶 IMPLEMENTADO, pendiente de build y prueba en dispositivo (2026-12-08)
- **Qué cambia**: las alertas se replanifican aunque el usuario no abra la app. Una tarea de `expo-background-task` + `expo-task-manager` (`services/backgroundRefresh.ts`) vuelve a pedir el tiempo cada 4 h y llama a `replanAlerts({ gpsData })`. Es un cliente más del planificador: `planAlerts` y `reconcileWithEpisodes` no cambian. Elimina la limitación de la sección de alertas con antelación ("si la app no se abre en más de un día no hay avisos")
- **Decisión: NO se pide ubicación en segundo plano**. La tarea usa las **últimas coordenadas de GPS guardadas** (las del snapshot `lastWeatherSnapshot`, que ya se guardaba). Pedir ubicación con la app cerrada exige `ACCESS_BACKGROUND_LOCATION`, y en Play eso obliga a rellenar un formulario de justificación (con vídeo) y a pasar una revisión aparte, con riesgo de rechazo y de retrasar la release. Para una app de tiempo, la ubicación de la última apertura basta: si el usuario cambia de ciudad, todo se corrige en cuanto abre la app (el arranque siempre vuelve a pedir GPS). Verificado con `expo prebuild` que el manifiesto no gana ningún permiso de ubicación nuevo ni ningún `uses-feature`
- **`index.ts` en la raíz es el punto de entrada REAL** (`"main"` en `package.json`) **y NO se debe borrar**. Importa `services/backgroundRefresh.ts` y después `expo-router/entry`. `TaskManager.defineTask` tiene que ejecutarse en el ámbito global en cuanto se carga el bundle: cuando Android lanza la tarea con la app cerrada no se monta ningún componente, así que definirla en `app/_layout.tsx` no serviría (el sistema despertaría el JS y no encontraría la tarea). En julio de 2026 se borró un `index.ts` por ser la plantilla de Expo sin usar (Fase 1); **este es otro archivo con otro propósito**. También está en `CLAUDE.md`
- **Intervalo: 4 h** (`BACKGROUND_REFRESH_INTERVAL_MINUTES = 240`, constante única y documentada en el propio servicio). `queryCost` medido con una llamada real: **1 por fetch**. Con 1000 registros/día del plan gratuito y 2 aperturas manuales al día por usuario: cada 2 h → 14 llamadas/día → ~71 usuarios con alertas; **cada 4 h → 8/día → ~125**; cada 6 h → 6/día → ~166. Solo cuentan los usuarios con alguna alerta activa, y Android suele ejecutar la tarea con menos frecuencia de la pedida (es un mínimo, Doze/App Standby la retrasan), así que son cotas superiores. **Se puede cambiar en versiones futuras**: `registerTaskAsync` no hace nada si la tarea ya está registrada, así que al registrar se guarda el intervalo usado (`backgroundRefreshIntervalMinutes` en AsyncStorage) y, en cada sincronización, si el guardado no coincide con la constante se da de baja la tarea y se vuelve a registrar con el valor nuevo (`decideRegistration`: registrar / no tocar / volver a registrar / dar de baja)
- **Cada ejecución**: lee las coordenadas guardadas (si no hay, termina) → comprueba el permiso de notificaciones sin pedirlo (si no está, termina) → comprueba que haya alguna alerta activa (defensivo) → inicializa i18n y las unidades del store (sin la app montada no lo ha hecho nadie: los textos saldrían como claves y en °C) → `fetchWeather` con las unidades guardadas, **sin Nominatim** (reutiliza el nombre de la ubicación del snapshot: la política de Nominatim desaconseja el tráfico automático repetitivo) y con 30 s de tiempo máximo → guarda el snapshot igual que en primer plano → `replanAlerts`. Nunca deja la tarea en estado de fallo: siempre devuelve `Success`
- **Cuota agotada** (HTTP 429 o texto de límite de Visual Crossing): no se reintenta en ese ciclo, termina con `reason: 'quota'` y espera al siguiente. `fetchWeather` lanza ahora `WeatherApiError` con el estado y el cuerpo de la respuesta para poder distinguirlo
- **Registro**: al arrancar la app y cada vez que cambian las alertas (`syncBackgroundRefreshRegistration()`), se registra si hay alguna alerta activa y se da de baja si no hay ninguna. **Deliberadamente no hay baja por inactividad** ("si no abre la app en X días"): el usuario ideal es justo el que nunca abre la app porque las notificaciones ya le sirven
- **Analytics**: `background_refresh { ok, reason, had_coords, scheduled_count, ms }` **en todas las ejecuciones**, también las que terminan pronto, para distinguir "la tarea no se ejecuta nunca" (no llega ningún evento) de "se ejecuta y sale a la primera" (llegan con `reason` ≠ `ok`). `reason`: `ok | no_coords | no_permission | no_alerts | network | quota | error` (`no_alerts` solo saldría si fallara la baja de la tarea). Se vacía la cola de PostHog (`flush`) al final de cada ejecución, porque el proceso puede morir antes del envío por lotes. `scheduled_count` = avisos realmente programados en esa pasada (`replanAlerts` devuelve ahora `{ ok, scheduledCount }`; 0 si falta el permiso de notificaciones)
- **Ajustes**: bajo la fila de Notificaciones, línea discreta "Última comprobación: hace 3 h" (última ejecución correcta, clave `backgroundRefreshLastOk`), o "todavía ninguna" si hay alertas activas y aún no se ha ejecutado. No se muestra sin alertas ni comprobaciones. Claves `settings.notifications.lastCheck*` en los 9 idiomas (días con plural, `_few`/`_many` en polaco; sin revisión nativa en pt-BR, fr, de, it, pl, tr)
- **Limitaciones**: no funciona en Expo Go (hace falta build de EAS). En Android, `expo-background-task` **no ejecuta la tarea con la app en primer plano** (la reprograma para dentro de 60 min). Algunos fabricantes (Xiaomi, Huawei, Samsung con ahorro agresivo) pueden retrasarla o matarla; forzar la detención de la app desde Ajustes del sistema la cancela hasta que se vuelva a abrir. La lista de Inicio sigue refrescando al abrir la app, como antes
- **Nombre de la ubicación en las notificaciones**: "Lluvia prevista a las 17:00 en Chiclana (80 %)". Sale de los datos de GPS con los que se planifica (`weatherData.location` del último fetch o del snapshot). Si no hay nombre real (vacío, o el texto por defecto "Tu ubicación"/"Your location"… que se guarda cuando falla Nominatim, en cualquiera de los 9 idiomas), se usa el texto de siempre, sin "en" colgando. Claves propias `alerts.notifications.{rain,wind,temp}{Forecast,Now}AtPlace` en vez de pegar " en {{place}}", porque preposición y orden cambian: "em" (pt-BR), "a" (it), "in" con el lugar tras la hora (de: "um 17:00 in Chiclana erwartet"), "À Chiclana, …" al principio en fr (evita "à 17:00 à Chiclana"); en pl va entre paréntesis y en tr como prefijo "Chiclana: …" para no tener que declinar el nombre (locativo polaco, sufijo -da/-de turco). Con varias alertas agrupadas, el lugar va **una sola vez en el título** (`groupedTitleAtPlace`: "⚠️ 2 alertas activadas en Chiclana"; en pl entre paréntesis y en tr como prefijo, igual que en el cuerpo) y cada línea usa el texto sin lugar; sin lugar, el título de siempre. Sin revisión nativa en pt-BR, fr, de, it, pl, tr
- Lógica pura en `utils/backgroundRefresh.ts` (`classifyFetchError`, `isValidCoords`, `shouldRegisterBackgroundRefresh`, `decideRegistration`, `timeAgo`) y `utils/alertNotificationText.ts` (`notificationPlace`, `alertTextKey`), con tests en `__tests__/backgroundRefresh.test.ts` y `__tests__/alertNotificationText.test.ts` (este último renderiza los textos reales de los 9 idiomas, con y sin lugar)
- Verificado: `tsc --noEmit` limpio, 167 tests en verde, bundle de Android compila con el nuevo punto de entrada, `expo prebuild` sin cambios en `uses-feature`/permisos de la app. **Pendiente**: prueba en dispositivo con un build real (ver "Cómo probar el refresco en segundo plano")

- **Desarrollo con Expo Go del SDK 54, no con development build (2026-12-08)**: se valoró instalar `expo-dev-client` para usar el perfil `development` de `eas.json` y se descartó tras auditarlo: en Android el autolinking enlaza `expo-dev-launcher`/`expo-dev-menu` también en release (`debugOnly` solo existe en iOS), así que el AAB de producción arrastraría sus dependencias (ML Kit barcode-scanning, play-services-code-scanner, Compose, Apollo y **OkHttp 3.14.9**, que choca con el 4.12.1 fijado por el aviso de seguridad de eMudhra), añadiría al manifiesto el `meta-data` de ML Kit y el esquema `exp+weather-alert-app`, y aumentaría su tamaño. Expo Go de Play se actualiza solo al último SDK y deja de abrir el proyecto: hay que instalar el **APK de Expo Go para SDK 54** desde https://expo.dev/go. Lo que Expo Go no cubre (tarea en segundo plano, RevenueCat) se prueba con un build `preview` y adb

**Cómo probar el refresco en segundo plano**
- `BackgroundTask.triggerTaskWorkerForTestingAsync()` **solo funciona en builds de depuración**: comprueba `__DEV__` y en producción devuelve `false` sin hacer nada (confirmado en el código de `expo-background-task` 1.0.10). Requeriría `expo-dev-client` (no instalado) y un build del perfil `development`
- **Vía recomendada, sobre un build de release (preview o el AAB de producción) con adb**:
  1. Instalar el build, abrir la app con GPS (para que haya coordenadas guardadas), activar al menos una alerta y aceptar el permiso de notificaciones
  2. **Mandar la app a segundo plano** (botón Inicio). Con la app en primer plano la tarea no se ejecuta
  3. Sacar el id del job: `adb shell dumpsys jobscheduler | grep -B2 -A2 com.zalaty.weatheralertapp`. Buscar la línea `JOB #u0aNNN/ID: … com.zalaty.weatheralertapp/androidx.work.impl.background.systemjob.SystemJobService`: el número tras la barra (`ID`) es el id del job
  4. Forzarlo (`-f` ignora las restricciones de red y el retraso de 4 h): `adb shell cmd jobscheduler run -f com.zalaty.weatheralertapp ID`
  5. Ver el log: `adb logcat -s BackgroundTaskScheduler BackgroundTaskWork ReactNativeJS` → deben aparecer `doWork: Running worker`, `runTasks: number of consumers 1` y `Task successfully finished`
- **Qué mirar**: en PostHog (Activity), un evento `background_refresh` con `reason: ok`, `had_coords: true` y `scheduled_count`; en Ajustes, "Última comprobación: ahora". Tras cada ejecución, WorkManager encola la siguiente con un id nuevo, así que hay que repetir el paso 3 antes de forzar otra

### 🛠️ Cómo lanzar un build de EAS (desde 2026-11-17)
- `.github/workflows/eas-build.yml` **ya no se ejecuta en cada push a `master`** (antes cada merge generaba un build y era fácil que uno saliera sin los cambios esperados, como el 27). Ahora se lanza:
  1. **Con un tag de versión** (lo normal): subir la versión en `app.json`, fusionar en `master`, y desde `master` actualizado:
     ```bash
     git checkout master && git pull
     git tag v1.4.1          # el mismo número que "version" en app.json
     git push origin v1.4.1
     ```
     El workflow comprueba que el tag coincide con `app.json` y falla si no (evita compilar `v1.4.2` con un `app.json` que aún dice 1.4.1)
  2. **A mano**: GitHub → Actions → "EAS Build Android" → *Run workflow* → rama `master`. Útil para repetir un build que falló sin crear otro tag
- El `versionCode` lo sigue poniendo EAS (`autoIncrement`); la versión visible (`version`) la decide `app.json`
- El progreso se ve en GitHub Actions y en expo.dev → proyecto → Builds. Al terminar, el `.aab` se sube a mano a Play Console (Internal testing → producción)
- **Antes de publicar, si el build cambia la orientación o los permisos** (en `app.json` o por una librería nueva): revisar el manifiesto, porque pueden aparecer `uses-feature` obligatorios implícitos que restringen dispositivos (lo que bloqueó la 1.4.1). Cómo: `npx expo prebuild --platform android --no-install` en una copia temporal del repo (con `node_modules` enlazado) y revisar `<uses-feature>`, permisos y `screenOrientation` en `android/app/src/main/AndroidManifest.xml`; después, en Play Console, la pestaña de dispositivos admitidos del AAB subido

### Material de Play Store regenerado 🔶 SCRIPTS LISTOS, faltan las capturas reales (2026-11-16)
- Sin cambios en la app ni nueva versión. Rama `material-tienda`
- **Auditoría previa**: `resize_screenshots.py` tenía rutas absolutas a `~/Descargas` y capturas de iPhone de mayo con la interfaz antigua; `generate_store_assets.py` dibujaba a mano el icono antiguo y un feature graphic con **barras blancas en lugar de texto**. Nada de `assets/store_screenshots/` lo leía la app ni el build. Eliminados con `git rm`: `assets/store_screenshots/` (incluidas `tablet_7`/`tablet_10`, que no se usan), `resize_screenshots.py` y `assets/feature-graphic.png` (sustituido por uno por idioma)
- **Scripts** (Pillow, en la raíz, fuera del build):
  - `generate_store_screenshots.py --raw <carpeta>`: 7 capturas 1080x1920 por idioma con degradado azul de la marca, titular arriba (Inter Bold 80 px, máx. 2 líneas) y la captura debajo con esquinas redondeadas y sombra suave, sin marco de dispositivo. Después genera el feature graphic y ejecuta la comprobación final
  - `generate_store_assets.py`: `assets/store-icon.png` (512x512, PNG de 32 bits **opaco**, sin esquinas propias —Play aplica la máscara—, a partir de `assets/icon.png` sobre el `backgroundColor` del adaptive icon de `app.json`, `#E6F4FE`) y feature graphic 1024x500 por idioma (icono a la izquierda, titular a la derecha). Contiene también las utilidades comunes y la comprobación
- **Titulares** en `store_captions.json` (por idioma: `source` = carpeta de capturas, `feature` y los 7 de las capturas). es-ES/es-419 son los definidos por David (es-419 usa "El clima de un vistazo"); **los de en-US, pt-BR, fr-FR, de-DE, it-IT, pl-PL y tr-TR están sin revisión nativa**. Tratamiento igual que en la app (vous en fr, siz en tr, Sie en de). Dos se acortaron porque no cabían: pl feature "Ostrzegę cię przed deszczem" y tr 02 "Uyarı zamanını siz seçin"
- **Si un titular no cabe en 2 líneas el script falla** antes de escribir nada, indicando idioma, imagen y ancho de cada palabra; nunca recorta ni reduce la fuente. Se reparte en 2 líneas lo más equilibradas posible
- **Fuente**: `assets/fonts/Inter-Bold.ttf` + `OFL.txt` (Inter, SIL OFL 1.1), sacada con `npm pack @expo-google-fonts/inter` en una carpeta temporal, sin añadir dependencias. Verificado que renderiza ñ, ß, ł, ż, ś, ć, ğ, ı, İ, ş, ő, ű, ç, ã, œ. La app no la importa (no entra en el bundle)
- **Salida** en `dist-store-assets/<locale>/` (`01_notification.png` … `07_dark.png` + `feature-graphic.png`), en `.gitignore`. No se versionan ni las imágenes generadas ni las capturas originales
- **Capturas opcionales (2026-11-18)**: una captura que falta en `--raw` ya no aborta: se omite con un aviso (`ℹ️ es-ES: sin 02_alerts, se omite`). Siguen siendo error (y no se genera nada): que falte un titular en `store_captions.json` (los 7 deben existir aunque no haya captura), que un titular no quepa en 2 líneas, y —nuevo— que un idioma se quede con **menos de 2 capturas** (mínimo de Play). Antes de generar cada idioma se borran sus capturas anteriores de `dist-store-assets/`, para que no se suba por error una de otra ejecución. El resumen final cuenta las capturas reales de cada idioma (válidas/generadas) y la comprobación de tamaños pasa sobre las que existan
- **Titular de la 01 cambiado (2026-11-18)**: la notificación real dice "Probabilidad de lluvia ahora: 94 %", y "Te aviso 1 hora antes de que llueva" la contradecía. Ahora: es-ES/es-419 "Alertas de lluvia, viento, frío y calor", en-US "Rain, wind, cold and heat alerts", de-DE "Warnungen bei Regen und Wind", fr-FR "Alertes pluie, vent, froid et chaleur", it-IT "Allerte pioggia, vento, freddo e caldo", pl-PL "Alerty: deszcz, wiatr, mróz, upał", pt-BR "Alertas de chuva, vento, frio e calor", tr-TR "Yağmur, rüzgâr, soğuk ve sıcak uyarıları". Los 9 caben en 2 líneas sin acortar (traducciones definidas por David; sin revisión nativa salvo es)

**Capturas disponibles (2026-11-18)** — por eso unas fichas llevan 6 capturas y otras 4:

| Captura | `es/` (es-ES, es-419) | `en/` (en-US, pt-BR, fr-FR, de-DE, it-IT, pl-PL, tr-TR) |
|---|---|---|
| 01_notification | ✅ | ✅ |
| 02_alerts | ❌ falta | ✅ |
| 03_home | ✅ | ✅ |
| 04_forecast | ✅ | ✅ |
| 05_official | ✅ | ❌ falta |
| 06_radar | ✅ | ❌ falta |
| 07_dark | ✅ | ❌ falta |
| **Total por ficha** | **6** | **4** |

- Para completar: `es/02_alerts.png` (pantalla Alertas con la app en español) y `en/05_official.png`, `en/06_radar.png`, `en/07_dark.png` (app en inglés). Basta con añadirlas a la carpeta y volver a ejecutar el script

**Cómo hacer las capturas**
1. En un Android (o emulador) en vertical; vale 720x1280, 1080x2400 o similar. Con datos reales y bonitos: un día con lluvia prevista y, para la 05, una zona con avisos oficiales activos
2. App en español para `es/` y en inglés para `en/`, en modo claro salvo la 07 (modo oscuro). Usuario premium para la 06 (radar/AQI) (`EXPO_PUBLIC_DEBUG_FORCE_PREMIUM` solo en Expo Go)
3. Nombres exactos: `01_notification` (notificación de alerta desplegada), `02_alerts` (pantalla Alertas), `03_home` (Inicio), `04_forecast` (Previsión), `05_official` (Inicio con avisos oficiales), `06_radar` (radar o calidad del aire), `07_dark` (cualquier pantalla en oscuro), en `.png`
4. Estructura: `<carpeta>/es/*.png` y `<carpeta>/en/*.png`. Fuera del repo (p. ej. `~/capturas-avisa`)

**Cómo regenerar**
- Todo (9 idiomas): `python3 generate_store_screenshots.py --raw ~/capturas-avisa`
- **Previsualizar un solo idioma**: `python3 generate_store_screenshots.py --raw ~/capturas-avisa --locale de-DE` (repetible: `--locale de-DE --locale fr-FR`) y abrir `dist-store-assets/de-DE/`
- Solo icono + feature graphics (no necesita capturas): `python3 generate_store_assets.py` (admite `--locale` y `--no-icon`)
- La barra de estado se recorta por defecto 32 dp (densidad estimada con 360 dp de ancho: 64 px a 720, 96 px a 1080). Si asoma o se come contenido: `--status-bar-dp 40` o `--crop-top 120` (píxeles exactos); `--crop-bottom N` para la barra de navegación de 3 botones
- Comprobación automática al final: entre 2 y 7 capturas 1080x1920 PNG < 8 MB (las que haya) y 1 feature graphic 1024x500 < 15 MB por idioma, `store-icon.png` 512x512 opaco. Si algo falla el script sale con código 1 y lista los problemas
- Probado con capturas sintéticas a 720x1280 y 1080x2400 (63 capturas + 9 feature graphics, ~0,2-0,3 MB cada una, ~40 s en total)

### Fase 7 — Widget de pantalla de inicio
- Se deja para más adelante por ser más laborioso en nativo Android/iOS
- Mejor decidir prioridad real una vez haya datos de analytics (Fase 2)

### Fase 8 — Crecimiento y retención
- Compartir previsión (ej. por WhatsApp)
- Prompt de valoración inteligente (pedir review tras una alerta útil, no al azar)
- Modo "qué me pongo hoy" (sugerencia simple de ropa/paraguas según el tiempo)
- Aviso de nueva versión disponible para usuarios sin auto-actualización en Android: chequeo de versión propio (JSON ligero alojado en GitHub Pages, igual que la política de privacidad, comparado contra `Constants.expoConfig?.version`) con banner sutil enlazando a Play Store. Descartada por ahora la vía nativa (Play Core In-App Updates / librerías como `sp-react-native-in-app-updates`) por requerir development build (no funciona en Expo Go); si se hace development build antes por otro motivo (ver nota de Fase 5 sobre push en Expo Go), valorar resolver ambas cosas juntas
- Mejoras de pulido, bajo esfuerzo y alto impacto, para el final cuando el core esté sólido

---

## 🌍 Ampliación de idiomas (más allá de Fase 1)

Trabajo en curso, en paralelo a las fases numeradas del roadmap — orden decidido: portugués (Brasil) → francés → alemán, priorizado por tamaño/relevancia de mercado para una app de tiempo.

- **Portugués de Brasil (pt-BR) ✅ AÑADIDO (2026-07-25)**: siguiendo exactamente el patrón de Fase 1. `i18n/locales/pt-BR.json` con vocabulario brasileño real (no traducción literal genérica: "Garoa" para Drizzle, "Céu limpo" para Clear, etc.), añadido a `SUPPORTED_LANGUAGES`/`INTL_LOCALES`/`resolveDeviceLanguage()`/`toApiLanguage()` en `i18n/index.ts`, selector en Settings ya soporta el 4º idioma sin cambios de layout (lista vertical dinámica). Direcciones de viento reutilizan el array de `es`/`es-419` (mismo set de abreviaturas verificado). Visual Crossing/Nominatim reciben `lang=pt` (genérico, sin distinguir BR/PT, igual que ya colapsaba es/es-419 a `es`). Verificado `tsc --noEmit`, bundle limpios, y confirmado en dispositivo real (iPhone 12, Expo Go)
- **Francés (fr) ✅ AÑADIDO (2026-07-25)**: mismo patrón. `i18n/locales/fr.json` con vocabulario real ("Bruine" no "Pluie fine", "Orage" no "Tonnerre", convenciones tipográficas francesas como espacio antes de `€`/`:`/`%`), construcción impersonal "M'avertir si..." en alertas para evitar ambigüedad tú/vous. Direcciones de viento reutilizan el array de es/pt-BR (mismo set de abreviaturas). **Bug real detectado y corregido durante la implementación**: `toApiLanguage()` no tenía caso explícito para `fr`, así que habría caído en el `default` (inglés) — la UI se habría visto en francés perfecto pero las descripciones del tiempo (Visual Crossing/Nominatim) habrían llegado en inglés por error silencioso. Corregido añadiendo el caso explícito. Verificado `tsc --noEmit`, bundle limpios, y confirmado en dispositivo real (iPhone 12, Expo Go)
- **Alemán (de) ✅ AÑADIDO (2026-07-25)**: mismo patrón. `i18n/locales/de.json` con vocabulario real (Nieselregen, Gewitter, Glatteis, terminología del DWD), construcción nominal en umbrales de alerta en vez de subordinada con "wenn" (el alemán exige verbo al final de la subordinada, rompía gramaticalmente al concatenar el valor del umbral)
  - **Bug funcional real detectado y corregido**: las direcciones de viento en alemán NO usan el mismo array que es/pt-BR/fr — en alemán O = Ost (Este) y W = West, al revés que en español/francés donde O = Oeste. Reutilizar el array de los otros idiomas habría invertido Este y Oeste en la UI para usuarios alemanes (dato meteorológico incorrecto, no solo un problema de traducción). Array corregido: `["N", "NO", "O", "SO", "S", "SW", "W", "NW"]`
  - **Mejora de arquitectura**: `toApiLanguage()` refactorizado de cadena de `if` a `Record<SupportedLanguage, ApiLanguage>` exhaustivo (`API_LANGUAGES`), mismo patrón que ya tenía `LANGUAGE_NAMES`. Ahora TypeScript exige mapear cada idioma nuevo en los 3 selectores (`INTL_LOCALES`, `LANGUAGE_NAMES`, `API_LANGUAGES`) — si se añade un idioma futuro sin mapearlo en alguno, falla `tsc --noEmit` en vez de caer en silencio a inglés (como pasó con francés antes de esta corrección)
  - Verificado `tsc --noEmit`, bundle limpios, y confirmado en dispositivo real (iPhone 12, Expo Go) — incluyendo direcciones de viento Este/Oeste correctas
- **Italiano (it) ✅ AÑADIDO (2026-07-26)**: mismo patrón. `i18n/locales/it.json` con vocabulario real (Pioviggine, Temporale —no "tuono", que es solo el sonido—, Sereno, Percepita). Direcciones de viento verificadas con cuidado: una primera fuente (rosa de los vientos histórica/náutica italiana) sugería L/P (Levante/Ponente) para Este/Oeste, distinto del patrón románico — pero se confirmó con fuente meteorológica moderna (meteoblue.it) que las apps de tiempo reales usan N/S/E/O estándar, igual que es/pt-BR/fr. Buen ejemplo de verificar en vez de asumir por similitud de idioma. Confirmado mapeo completo en los 3 `Record` exhaustivos — el propio `tsc --noEmit` limpio sirve de prueba de que ninguno quedó sin mapear. Verificado `tsc --noEmit` y bundle limpios
- **Polaco (pl) ✅ AÑADIDO (2026-07-26)**: mismo patrón. `i18n/locales/pl.json` con vocabulario real (Mżawka, Burza —no "Grzmot", que es solo el sonido—, Gołoledź, Bezchmurnie)
  - **Plurales verificados, no necesarios**: revisado explícitamente si el sistema de plurales complejo del polaco (`_one/_few/_many/_other`) hacía falta en i18next — no, porque ninguna interpolación numérica del proyecto va seguida de un sustantivo que decline (van seguidas de %, °C, km/h, que no cambian). Los dos únicos casos de número+sustantivo son texto estático fijo, resueltos a mano con la forma gramatical correcta: "1 aktywny alert" (singular) y "Co 30 minut" (genitivo plural, categoría "many" por terminar en 0)
  - **Direcciones de viento — tercer patrón distinto encontrado**: ni el patrón románico (E/O) ni el alemán (O/W invertido) — el polaco meteorológico usa la convención internacional prestada del inglés (E/W), distinta de sus propias abreviaturas nativas (wsch./zach.) que aparecían en una primera fuente no especializada. Verificado con fuente meteorológica real (infometeo.pl). Array: `["N", "NE", "E", "SE", "S", "SW", "W", "NW"]`
  - Confirmado mapeo completo en los 3 `Record` exhaustivos. Verificado `tsc --noEmit` y bundle limpios
- **Turco (tr) ✅ AÑADIDO (2026-07-26)**: mismo patrón. `i18n/locales/tr.json` con vocabulario real (Çiseleme, Gök gürültülü fırtına/Gök gürültülü sağanak yağış —términos MGM distintos para tormenta sola vs. con lluvia—, Buzlanma, Hortum como palabra turca real en vez de préstamo)
  - **Cuarta convención de viento distinta, verificada con fuente oficial**: ni románica (E/O), ni alemana (O/W invertida), ni el préstamo internacional del polaco (E/W) — el turco usa letras nativas propias, verificado contra el Meteoroloji Genel Müdürlüğü (servicio meteorológico estatal turco): `["K", "KD", "D", "GD", "G", "GB", "B", "KB"]` (Kuzey/Doğu/Güney/Batı = Norte/Este/Sur/Oeste)
  - **Codificación de caracteres especiales verificada en dos capas**: JSON crudo (script Python UTF-8) y superviviencia dentro del bundle de Metro, prestando atención al problema clásico turco de la I con/sin punto (İ/i vs I/ı) y la ortografía con apóstrofo ante sufijos en palabras extranjeras (`Premium'a`)
  - **Ajustes gramaticales estructurales**: turco es SOV (verbo al final), mismo problema que alemán con cláusulas condicionales — resuelto con formato nominal en vez de condicional. No requiere pluralización tras números (a diferencia del polaco). Símbolo `%` va antes del número (`%70`), aplicado donde el JSON controla el orden libremente
  - **Limitación preexistente identificada (no corregida, fuera de alcance)**: el símbolo `%` en `alerts.tsx` está hardcodeado como valor de código (`unit: '%'`), no traducible por locale — existe en las 9 locales por igual, candidata a tarea propia futura si se quiere pulir, pero de impacto menor (cosmético, no funcional)
  - Confirmado mapeo completo en los 3 `Record` exhaustivos. Verificado `tsc --noEmit` y bundle limpios
- **✅ BLOQUE DE IDIOMAS CERRADO (2026-07-26)**: 9 idiomas en total (es, es-419, en, pt-BR, fr, de, it, pl, tr). Siguiente paso: Fase 4 (múltiples ubicaciones)
- Nota: cada nuevo idioma en la app es independiente de la ficha de Play Store en ese idioma (ASO) — ver sección de Consideraciones futuras para el seguimiento de fichas de tienda por idioma

## 💭 Consideraciones futuras (no priorizadas aún)

**Comportamiento al perder premium: alertas/ubicaciones existentes por encima del límite gratuito**
- Detectado 2026-07-29 durante pruebas: al cancelar la suscripción de prueba, el usuario conserva las alertas/ubicaciones creadas de más (por encima del límite free de 1), ya que el gate de `useIsPremium()` solo bloquea *crear* nuevas, no revisa el estado de las existentes al perder premium
- **Decisión consciente (2026-07-29)**: se mantiene así por ahora ("Opción A" — grandfathering, sin cambios de código) por ser lo menos agresivo y de coste cero, coherente con la filosofía de "sin agresividad" del proyecto, y porque con el volumen de usuarios actual (7) el riesgo de abuso (suscribirse un día, configurar todo, cancelar, disfrutar gratis indefinidamente) es insignificante
- **Riesgo aceptado, no ignorado**: si el volumen de usuarios crece (sobre todo con cualquier campaña de marketing/ASO agresiva), este agujero de monetización deja de ser insignificante. Revisar entonces si conviene implementar "Opción B": bloquear (no borrar) automáticamente el exceso al perder premium, reactivable sin pérdida de datos si el usuario vuelve a suscribirse
- Trigger para revisar esta decisión: antes de cualquier campaña de crecimiento pagado, o al superar un volumen de usuarios significativo

**Icono y splash screen rediseñados**
- 2026-07-29: nueva versión del icono (sol + nube) diseñada sin marco de forma propio, pensada para vivir como capa foreground del sistema de adaptive icon de Android (dejando que `backgroundColor` controle el fondo en vez de "hornear" una forma dentro de la imagen) — el diseño anterior llevaba un octágono con bordes angulosos "horneado" en el propio archivo, lo que chocaba con el sistema de máscaras del launcher
- Archivos generados y sustituidos en `assets/`: `icon.png`, `splash-icon.png`, `android-icon-foreground.png`, `android-icon-background.png`, `android-icon-monochrome.png`, `favicon.png` — mismos nombres, cero cambios necesarios en `app.json`
- Pendiente de verificar en build real (no visible en Expo Go): icono en pantalla de inicio, splash al abrir la app, y opcionalmente el "themed icon" de Android 13+ con la versión monocromática

**Fichas de Play Store en los 6 idiomas nuevos (pt-BR, fr, de, it, pl, tr)**
- Planteado 2026-07-27: la app ya soporta 9 idiomas, pero Play Store solo tiene fichas de tienda (Store Listing) en `es-ES` y `en-US` — usuarios de los otros 6 mercados ven la ficha en español/inglés al buscar en Play Store, independientemente del idioma que hable la app
- Importante: esto no es solo traducir el texto ya existente — para que aporte descargas reales hace falta investigar palabras clave por mercado (mismo enfoque que la distinción "Tiempo" vs "Clima" entre es/es-419), no una traducción literal
- Motivación explícita de David: volumen de descargas actual muy bajo, así que mejorar ASO en más mercados es palanca directa para crecimiento, no solo "cobertura por cobertura"
- Decisión: no priorizado todavía, pero marcado como candidato de alto valor a revisar pronto dado el bajo volumen actual — no confundir con "ya está hecho" solo porque la app esté traducida

**API propia como proxy/caché sobre Visual Crossing (y otras APIs futuras)**
- Idea planteada 2026-07-14: montar un pequeño backend propio (en el hosting de Hostinger que ya tiene David) que actúe de intermediario entre la app y Visual Crossing (y futuras APIs como AQI/radar de lluvia)
- Beneficio 1 — caché compartida real: hoy cada dispositivo cachea 30-60 min en su propio AsyncStorage; un backend propio podría cachear por ubicación y servir a todos los usuarios que consulten la misma zona en la misma ventana de tiempo, reduciendo drásticamente las llamadas reales a Visual Crossing según crezca la base de usuarios
- Beneficio 2 — protección real de la API key: al usar `EXPO_PUBLIC_WEATHER_API_KEY`, la key se empaqueta en el bundle JS y es extraíble descompilando el APK (EAS Secrets protege el build, no el bundle final); con backend propio la key viviría solo en servidor
- Coste: pasar de "100% client-side" a mantener un servicio corriendo (uptime, logs, nuevo punto de fallo)
- Requisito técnico pendiente de confirmar: tipo de plan de Hostinger (hosting compartido no soporta procesos Node.js persistentes; VPS o Cloud sí, o alternativa serverless tipo Cloudflare Workers/Vercel Functions/Railway)
- Decisión: no priorizado por ahora; revisar si el volumen de descargas/uso crece lo suficiente como para justificarlo

**Aviso de nueva versión + ficha en inglés**: ver notas en Fase 2 y Fase 8 respectivamente

**Salud técnica pendiente (avisos de Play Console, no bloqueantes)**
Tres "acciones recomendadas" detectadas por Play Console tras subir el build 1.2.0 (12), ninguna bloquea la publicación actual:
1. **APIs deprecadas para edge-to-edge** (`setStatusBarColor`/`setNavigationBarColor`, deprecadas en Android 15): probablemente provienen de una dependencia nativa del stack (ej. `react-native-screens`) usando APIs antiguas. Prioridad baja — se espera que se resuelva solo al actualizar Expo SDK y dependencias en el futuro, no requiere acción manual inmediata
2. **Restricciones de orientación/tamaño para pantallas grandes** (tablets): la app está fijada a `"orientation": "portrait"` sin soporte de tablet. Decisión consciente de mantenerlo así por ahora — el esfuerzo de soportar tablets no compensa para una app de tiempo enfocada en móvil con la base de usuarios actual; revisar si el volumen de uso en tablets lo justifica en el futuro
3. **Optimización R8 recomendada** ✅ DIAGNOSTICADA (2026-07-17): la causa real no era `eas.json`/`eas submit` (no gestionan esto en absoluto), sino que **R8 estaba completamente desactivado** (`minifyEnabled false`, sin `expo-build-properties`), por lo que nunca se generaba `mapping.txt`. Arreglo: instalado `expo-build-properties`, configurado en `app.json` con `enableMinifyInReleaseBuilds: true` + `enableShrinkResourcesInReleaseBuilds: true` (nombres nuevos; `enableProguardInReleaseBuilds` está deprecado desde SDK 54). Con AGP ≥4.2, el `.aab` incluye el mapping embebido automáticamente, sin pasos manuales de EAS
   - **Precaución antes de activarlo en producción**: R8 reescribe bytecode real y puede romper librerías con reflexión si falta alguna regla de ProGuard — precedente real documentado en expo/expo#15761 (crash de `react-native-svg` tras activar minificación). Dado que el proyecto no tiene test suite, este cambio se probará en un build de EAS **separado** de la release 1.2.0 ya enviada, con prueba manual exhaustiva en dispositivo real de: RevenueCat (`initPurchases` sin crash), PostHog (eventos siguen llegando al dashboard), notificaciones (se disparan correctamente) e i18n (cambio de idioma sigue funcionando) — estas son las áreas de mayor riesgo por depender de módulos nativos/reflexión

---

**Nota de flujo de trabajo**: la implementación técnica de cada fase se realiza en Claude Code sobre el repo real (`github.com/zalaty/weather-alert-app`); este documento y las conversaciones en Claude.ai se usan para decisiones de arquitectura, planificación y consultas puntuales entre fases.
