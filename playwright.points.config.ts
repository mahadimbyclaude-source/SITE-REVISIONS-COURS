// Tests de bout en bout des points et du classement, avec le VRAI serveur (Pages Functions) et une
// base D1 locale de test, vidée à chaque lancement : npm run build, puis npm run test:points.
// Sous Windows, Microsoft Edge déjà installé ; ailleurs PW_CHANNEL=chrome.
import { defineConfig } from '@playwright/test';

const PORT = 8790;
const channel = process.env.PW_CHANNEL ?? (process.platform === 'win32' ? 'msedge' : undefined);
const BASE_TEST = '.wrangler/test-points';

export default defineConfig({
  testDir: 'tests',
  testMatch: 'points.spec.ts',
  outputDir: 'test-results/artefacts-points',
  // Les tests partagent une base et un classement : un seul à la fois.
  workers: 1,
  fullyParallel: false,
  timeout: 60_000,
  reporter: [['list']],
  use: {
    baseURL: `http://localhost:${PORT}`,
    channel,
  },
  projects: [{ name: 'points', use: { viewport: { width: 1280, height: 900 } } }],
  webServer: {
    command:
      `node -e "require('fs').rmSync('${BASE_TEST}', { recursive: true, force: true })" && ` +
      `npx wrangler pages dev dist --port ${PORT} --compatibility-date=2026-04-01 --d1 DB ` +
      `--persist-to ${BASE_TEST} --binding COMPTES_ITERATIONS=10000`,
    url: `http://localhost:${PORT}`,
    reuseExistingServer: false,
    timeout: 120_000,
  },
});
