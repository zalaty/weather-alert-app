// PUNTO DE ENTRADA REAL DE LA APP ("main" en package.json). NO BORRAR.
//
// No es la plantilla de Expo (esa se borró en julio de 2026 por no usarse). Este archivo es
// necesario: TaskManager.defineTask (refresco en segundo plano, services/backgroundRefresh.ts)
// tiene que ejecutarse en el ámbito global en cuanto se carga el bundle. Cuando Android lanza la
// tarea con la app cerrada no se monta ningún componente, así que definirla en app/_layout.tsx no
// sirve: el sistema despertaría el JS y no encontraría la tarea.
//
// El orden importa: primero la tarea, después el arranque normal de Expo Router.
import './services/backgroundRefresh';
import 'expo-router/entry';
