// Configuración de las pruebas aprobadas. Está bajo candado: solo cambia con el sí de Hannia.
import { defineConfig } from '@playwright/test';

const SITIO = 'http://127.0.0.1:4317/ya-postule/';

export default defineConfig({
  testDir: 'pruebas/aprobadas',
  fullyParallel: true,
  forbidOnly: true,
  retries: 0,
  reporter: 'dot',
  use: {
    baseURL: SITIO,
    channel: 'chrome',
    locale: 'es-CO',
    timezoneId: 'America/Bogota',
    viewport: { width: 1440, height: 900 },
  },
  // Se prueba la versión final del sitio, en la misma carpeta que tendrá en GitHub Pages.
  webServer: {
    command: 'npm run build && node pruebas/servidor.mjs',
    url: SITIO,
    reuseExistingServer: false,
    timeout: 120_000,
  },
});
