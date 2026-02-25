import JSZip from 'jszip';

export type WebglGameManifest = {
  /** Logical id of the game (your own identifier). */
  gameId: string;
  /** Base name of the Unity build, e.g. `TestBuild`. */
  buildName: string;
  /** Optional subfolder under the game root (e.g. `TestBuild/`). */
  subPath?: string;
  /**
   * Base URL that contains `Build/` and `TemplateData/`, e.g.
   * `/games/current/TestBuild` or `/games/web-test/TestBuild`.
   */
  baseUrl: string;
};

export type UnityBuildConfig = {
  baseUrl: string;
  loaderUrl: string;
  dataUrl: string;
  frameworkUrl: string;
  codeUrl: string;
  templateDataUrl: string;
};

/** Same as UnityBuildConfig but URLs may be blob URLs (from loadFromZip). Call revoke() on unmount. */
export type UnityBuildConfigFromZip = UnityBuildConfig & {
  revoke?: () => void;
};

export type LoadUnityConfigOptions = {
  /** When true, expect uncompressed files (no `.gz` suffix). */
  useUncompressed?: boolean;
};

/**
 * Build full Unity WebGL URLs (loader, data, framework, wasm, TemplateData) from a manifest.
 * This lives in libs so features only deal with high-level game metadata.
 */
export const buildUnityConfigFromManifest = (
  manifest: WebglGameManifest,
  options?: LoadUnityConfigOptions,
): UnityBuildConfig => {
  const { baseUrl, buildName } = manifest;
  const useUncompressed = options?.useUncompressed ?? false;
  const ext = useUncompressed ? "" : ".gz";

  return {
    baseUrl,
    loaderUrl: `${baseUrl}/Build/${buildName}.loader.js`,
    dataUrl: `${baseUrl}/Build/${buildName}.data${ext}`,
    frameworkUrl: `${baseUrl}/Build/${buildName}.framework.js${ext}`,
    codeUrl: `${baseUrl}/Build/${buildName}.wasm${ext}`,
    templateDataUrl: `${baseUrl}/TemplateData`,
  };
};

/**
 * Fetch a manifest.json and return Unity build URLs derived from it.
 */
export const loadUnityConfigFromManifest = async (
  manifestUrl: string,
  options?: LoadUnityConfigOptions,
): Promise<UnityBuildConfig> => {
  const res = await fetch(manifestUrl);
  if (!res.ok) {
    throw new Error(`Failed to load game manifest from ${manifestUrl}`);
  }
  const manifest = (await res.json()) as WebglGameManifest;
  return buildUnityConfigFromManifest(manifest, options);
};

/** Decompress gzip blob in the browser so blob URLs serve uncompressed data (Unity expects no Content-Encoding on blobs). */
async function decompressGzip(blob: Blob): Promise<Blob> {
  const ds = new DecompressionStream('gzip');
  const stream = blob.stream().pipeThrough(ds);
  const buf = await new Response(stream).arrayBuffer();
  return new Blob([buf]);
}

/**
 * Download a zip from URL (e.g. bucket/Drive), extract in the browser, and return Unity build
 * config with blob URLs. .gz files are decompressed before creating blobs so Unity's loader
 * gets plain data (blob URLs cannot send Content-Encoding: gzip). Call revoke() when unmounting.
 */
export const loadUnityConfigFromZip = async (
  zipUrl: string,
  options?: LoadUnityConfigOptions,
): Promise<UnityBuildConfigFromZip> => {
  const useUncompressed = options?.useUncompressed ?? false;
  const ext = useUncompressed ? '' : '.gz';

  const res = await fetch(zipUrl);
  if (!res.ok) {
    throw new Error(`Failed to download game zip: ${res.status} ${res.statusText}`);
  }
  const arrayBuffer = await res.arrayBuffer();
  const bytes = new Uint8Array(arrayBuffer);
  if (bytes.length < 4 || bytes[0] !== 0x50 || bytes[1] !== 0x4b) {
    throw new Error(
      'Downloaded file is not a zip (expected PK header). The server may have returned an HTML page (e.g. Google Drive confirm). Try pre-extracting with: npm run game:unzip -- <url> <gameId>',
    );
  }
  const zip = await JSZip.loadAsync(arrayBuffer);

  const blobUrls: string[] = [];
  const revoke = () => {
    blobUrls.forEach((url) => URL.revokeObjectURL(url));
    blobUrls.length = 0;
  };

  let loaderPath: string | null = null;
  let buildName: string | null = null;

  zip.forEach((relativePath) => {
    if (relativePath.endsWith('.loader.js') && relativePath.includes('Build/')) {
      loaderPath = relativePath;
      const name = relativePath.replace(/.*\//, '').replace(/\.loader\.js$/, '');
      if (name) buildName = name;
    }
  });

  if (!loaderPath || !buildName) {
    revoke();
    throw new Error('Zip does not contain a Build/*.loader.js file');
  }

  const loaderPathStr: string = loaderPath;
  const buildNameStr: string = buildName;
  const baseDir = loaderPathStr.replace(/Build\/[^/]+\.loader\.js$/, '');
  const frameworkPath = `${baseDir}Build/${buildNameStr}.framework.js${ext}`;
  const codePath = `${baseDir}Build/${buildNameStr}.wasm${ext}`;
  const dataPath = `${baseDir}Build/${buildNameStr}.data${ext}`;

  const loaderFile = zip.file(loaderPathStr);
  const frameworkFile = zip.file(frameworkPath);
  const codeFile = zip.file(codePath);
  const dataFile = zip.file(dataPath);

  if (!loaderFile || !frameworkFile || !codeFile || !dataFile) {
    revoke();
    const missing = [
      !loaderFile && 'loader',
      !frameworkFile && 'framework',
      !codeFile && 'code',
      !dataFile && 'data',
    ]
      .filter(Boolean)
      .join(', ');
    throw new Error(`Zip missing required files: ${missing}`);
  }

  const loaderBlob = await loaderFile.async('blob');
  const frameworkRaw = await frameworkFile.async('blob');
  const codeRaw = await codeFile.async('blob');
  const dataRaw = await dataFile.async('blob');

  const frameworkBlob = useUncompressed ? frameworkRaw : await decompressGzip(frameworkRaw);
  const codeBlob = useUncompressed ? codeRaw : await decompressGzip(codeRaw);
  const dataBlob = useUncompressed ? dataRaw : await decompressGzip(dataRaw);

  const loaderUrl = URL.createObjectURL(loaderBlob);
  const frameworkUrl = URL.createObjectURL(frameworkBlob);
  const codeUrl = URL.createObjectURL(codeBlob);
  const dataUrl = URL.createObjectURL(dataBlob);
  blobUrls.push(loaderUrl, frameworkUrl, codeUrl, dataUrl);

  return {
    baseUrl: '',
    loaderUrl,
    frameworkUrl,
    codeUrl,
    dataUrl,
    templateDataUrl: '',
    revoke,
  };
};

