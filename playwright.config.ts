// Pruebas automáticas de los formularios (Playwright).
// Uso:  npm run pruebas          → corre todo contra el sitio compilado
//       npm run pruebas:ver      → lo mismo, viendo el navegador
//       SITIO=https://msgsolucionesdigitales.github.io npm run pruebas   → contra el sitio publicado
import { defineConfig, devices } from '@playwright/test';

const sitio = process.env.SITIO;

export default defineConfig({
  testDir: './pruebas',
  timeout: 30_000,
  fullyParallel: true,
  retries: process.env.CI ? 1 : 0,
  reporter: [['list'], ['html', { open: 'never', outputFolder: 'pruebas/informe' }]],
  use: {
    baseURL: sitio || 'http://localhost:4173',
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    launchOptions: process.env.CHROMIUM ? { executablePath: process.env.CHROMIUM } : {},
  },
  projects: [
    { name: 'compu', use: { ...devices['Desktop Chrome'] } },
    { name: 'celular', use: { ...devices['Pixel 7'] } },
  ],
  // Si no se indica SITIO, levanta el sitio compilado (antes hay que correr `npm run build`).
  webServer: sitio ? undefined : {
    command: 'npx vite preview --port 4173 --strictPort',
    url: 'http://localhost:4173',
    reuseExistingServer: true,
    timeout: 60_000,
  },
});
