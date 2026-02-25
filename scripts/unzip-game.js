#!/usr/bin/env node
/**
 * Download (optional) and unzip a Unity WebGL build. One game per run; only that game's folder is created/overwritten.
 *
 * Usage:
 *   node scripts/unzip-game.js <zip-path> <gameId>           # Extract to public/games/<gameId>/
 *   node scripts/unzip-game.js <zip-path> <gameId> --single # Extract to public/games/current/ (overwrite only this slot)
 *
 * With --single: only one game is on disk at a time (public/games/current). Run again to switch games.
 * Writes public/games/current/manifest.json so the app can load the current build.
 *
 * Google Drive: use share link or direct download URL. Script extracts FILE_ID from view links.
 */

import fs from 'fs';
import path from 'path';
import https from 'https';
import http from 'http';
import { fileURLToPath } from 'url';
import AdmZip from 'adm-zip';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const PUBLIC_GAMES = path.join(ROOT, 'public', 'games');

function extractGoogleDriveId(url) {
  const match = url.match(/\/file\/d\/([a-zA-Z0-9_-]+)/);
  return match ? match[1] : null;
}

function isGoogleDriveViewUrl(url) {
  return /drive\.google\.com\/file\/d\//.test(url);
}

function toGoogleDriveDownloadUrl(url) {
  const id = extractGoogleDriveId(url);
  if (id) return `https://drive.google.com/uc?export=download&id=${id}`;
  if (url.includes('export=download') && url.includes('id=')) return url;
  return url;
}

function downloadToFile(url, destPath) {
  return new Promise((resolve, reject) => {
    const protocol = url.startsWith('https') ? https : http;
    const request = protocol.get(url, { headers: { 'User-Agent': 'Node-Unzip-Game/1.0' } }, (res) => {
      const redirect = res.headers.location;
      if (redirect && res.statusCode >= 300 && res.statusCode < 400) {
        downloadToFile(redirect, destPath).then(resolve).catch(reject);
        return;
      }
      if (res.statusCode !== 200) {
        reject(new Error(`Download failed: ${res.statusCode} ${res.statusMessage}`));
        return;
      }
      const file = fs.createWriteStream(destPath);
      res.pipe(file);
      file.on('finish', () => {
        file.close();
        resolve();
      });
      file.on('error', (err) => {
        fs.unlink(destPath, () => {});
        reject(err);
      });
    });
    request.on('error', reject);
  });
}

/**
 * Find the directory that contains Build/ (and optionally TemplateData/).
 * Some zips have Build/ at root; others have a single top-level folder (e.g. TestBuild/) containing Build/.
 */
function findGameRoot(gameDir) {
  const buildAtRoot = path.join(gameDir, 'Build');
  if (fs.existsSync(buildAtRoot)) return { root: gameDir, subPath: '' };
  const entries = fs.readdirSync(gameDir, { withFileTypes: true });
  const dirs = entries.filter((e) => e.isDirectory());
  if (dirs.length === 1) {
    const sub = path.join(gameDir, dirs[0].name);
    if (fs.existsSync(path.join(sub, 'Build'))) return { root: sub, subPath: dirs[0].name };
  }
  return null;
}

function detectBuildName(buildDir) {
  if (!fs.existsSync(buildDir)) return null;
  const files = fs.readdirSync(buildDir);
  const loader = files.find((f) => f.endsWith('.loader.js'));
  if (!loader) return null;
  return path.basename(loader, '.loader.js');
}

async function main() {
  const args = process.argv.slice(2);
  const singleIndex = args.indexOf('--single');
  const useSingle = singleIndex !== -1;
  if (useSingle) args.splice(singleIndex, 1);
  const input = args[0];
  const gameId = args[1];

  if (!input || !gameId) {
    console.error('Usage: node scripts/unzip-game.js <zip-url-or-path> <gameId> [--single]');
    console.error('  --single  extract to public/games/current/ (overwrite only; one game on disk)');
    process.exit(1);
  }

  const outDir = useSingle ? path.join(PUBLIC_GAMES, 'current') : path.join(PUBLIC_GAMES, gameId);
  fs.mkdirSync(path.dirname(outDir), { recursive: true });

  let zipPath;
  if (input.startsWith('http://') || input.startsWith('https://')) {
    const downloadUrl = isGoogleDriveViewUrl(input) ? toGoogleDriveDownloadUrl(input) : input;
    zipPath = path.join(ROOT, 'tmp', `game-${gameId}.zip`);
    fs.mkdirSync(path.dirname(zipPath), { recursive: true });
    console.log('Downloading...', downloadUrl);
    await downloadToFile(downloadUrl, zipPath);
    console.log('Downloaded to', zipPath);
  } else {
    zipPath = path.isAbsolute(input) ? input : path.resolve(process.cwd(), input);
    if (!fs.existsSync(zipPath)) {
      console.error('File not found:', zipPath);
      process.exit(1);
    }
  }

  if (fs.existsSync(outDir)) {
    console.log('Removing existing', outDir);
    fs.rmSync(outDir, { recursive: true });
  }
  fs.mkdirSync(outDir, { recursive: true });

  const zip = new AdmZip(zipPath);
  zip.extractAllTo(outDir, true);
  console.log('Extracted to', outDir);

  const gameRoot = findGameRoot(outDir);
  const buildDir = gameRoot ? path.join(gameRoot.root, 'Build') : path.join(outDir, 'Build');
  const buildName = detectBuildName(buildDir);
  const subPath = gameRoot?.subPath ?? '';
  const basePath = useSingle ? 'current' + (subPath ? `/${subPath}` : '') : (gameRoot?.subPath ? `${gameId}/${gameRoot.subPath}` : gameId);
  const base = `/games/${basePath}`;

  if (useSingle && buildName) {
    const manifestPath = path.join(outDir, 'manifest.json');
    const manifest = { gameId, buildName, subPath: subPath || undefined, baseUrl: base };
    fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2));
    console.log('Wrote', manifestPath);
  }

  if (buildName) {
    console.log('\nBuild name:', buildName);
    console.log('Base URL:', base);
    if (!useSingle) {
      console.log('Add to your game config (e.g. game-arcade/data/games.ts):');
      console.log(`
  {
    id: '${gameId}',
    name: 'Your Game Name',
    description: '...',
    category: 'adventure',
    thumbnail: '${base}/TemplateData/unity-logo-dark.png',
    buildUrl: '${base}',
    loaderUrl: '${base}/Build/${buildName}.loader.js',
    dataUrl: '${base}/Build/${buildName}.data.gz',
    frameworkUrl: '${base}/Build/${buildName}.framework.js.gz',
    codeUrl: '${base}/Build/${buildName}.wasm.gz',
    templateDataUrl: '${base}/TemplateData',
    companyName: 'DefaultCompany',
    productName: '${buildName}',
    productVersion: '0.1',
  },
`);
    } else {
      console.log('Single slot: app should load from /games/current (see manifest.json for buildName).');
    }
  } else {
    console.log('No Build/*.loader.js found; set loaderUrl/dataUrl/frameworkUrl/codeUrl manually.');
  }

  if (input.startsWith('http') && fs.existsSync(zipPath)) {
    fs.unlinkSync(zipPath);
    console.log('Removed temp zip.');
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
