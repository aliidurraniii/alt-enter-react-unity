import type { GameConfig } from '../types';

/**
 * Use uncompressed Unity build (no .gz) to avoid "function signature mismatch" in some setups.
 * In Unity: Publishing Settings → Compression Format = Disabled, then rebuild.
 * See public/Build/UNITY_WEBGL_TROUBLESHOOTING.md for more.
 */
const useUncompressed =
  typeof import.meta.env?.VITE_UNITY_UNCOMPRESSED !== 'undefined' &&
  String(import.meta.env.VITE_UNITY_UNCOMPRESSED) === '1';

/**
 * Unity WebGL games.
 * - loadFromApi: zip URL comes from API (GET /api/games/:id/zip-url), then load from zip.
 * - zipUrl: app downloads this zip, extracts in browser, runs build.
 * - Otherwise: static build already on server (or extracted by unzip-game script).
 */
const GAMES_BASE = '/games/web-test/TestBuild';

export const GAMES: GameConfig[] = [
  {
    id: 'web-test',
    name: 'Web Test',
    description: 'A small Unity game — click to play and explore!',
    category: 'adventure',
    thumbnail: `${GAMES_BASE}/TemplateData/unity-logo-dark.png`,
    buildUrl: GAMES_BASE,
    loaderUrl: `${GAMES_BASE}/Build/TestBuild.loader.js`,
    dataUrl: useUncompressed ? `${GAMES_BASE}/Build/TestBuild.data` : `${GAMES_BASE}/Build/TestBuild.data.gz`,
    frameworkUrl: useUncompressed
      ? `${GAMES_BASE}/Build/TestBuild.framework.js`
      : `${GAMES_BASE}/Build/TestBuild.framework.js.gz`,
    codeUrl: useUncompressed ? `${GAMES_BASE}/Build/TestBuild.wasm` : `${GAMES_BASE}/Build/TestBuild.wasm.gz`,
    templateDataUrl: `${GAMES_BASE}/TemplateData`,
    companyName: 'DefaultCompany',
    productName: 'Web Test',
    productVersion: '0.1',
  },
  {
    id: 'web-test-zip',
    name: 'Web Test (from zip)',
    description: 'Same game — zip URL from API, then download, extract in browser, and play.',
    category: 'adventure',
    thumbnail: `${GAMES_BASE}/TemplateData/unity-logo-dark.png`,
    buildUrl: '',
    loaderUrl: '',
    dataUrl: '',
    frameworkUrl: '',
    codeUrl: '',
    templateDataUrl: '',
    companyName: 'DefaultCompany',
    productName: 'Web Test',
    productVersion: '0.1',
    loadFromApi: true,
  },
];
