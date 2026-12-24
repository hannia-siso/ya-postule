import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  // En GitHub Pages el sitio cuelga de esta carpeta.
  base: '/ya-postule/',
  plugins: [react()],
  // Las pruebas libres viven junto al código. Las aprobadas las corre Playwright.
  test: { include: ['src/**/*.test.{ts,tsx}'] },
});
