import { loadUnityConfigFromZip } from "@libs/service-providers";
import type { GameConfig, GameCategory } from "../../features/game-arcade/types";

/** Direct download URL for TestBuild.zip (Drive; replace with your bucket/API later). */
const DRIVE_ZIP_URL =
  "https://drive.google.com/uc?export=download&id=1QUzef6yThidMHigd9Fb_ezaBYyzIXMEG";

/** In dev we use proxy to avoid CORS. */
function getDefaultZipUrl(): string {
  if (typeof import.meta.env?.DEV !== "undefined" && import.meta.env.DEV) {
    return `/api/proxy-download?url=${encodeURIComponent(DRIVE_ZIP_URL)}`;
  }
  return DRIVE_ZIP_URL;
}

export type GameLoaderMeta = {
  id: string;
  name: string;
  description: string;
  category: GameCategory;
  thumbnail: string;
};

const useUncompressed =
  typeof import.meta.env?.VITE_UNITY_UNCOMPRESSED !== "undefined" &&
  String(import.meta.env.VITE_UNITY_UNCOMPRESSED) === "1";

/**
 * Fetches the zip URL for a game (e.g. from your backend).
 * For now calls GET /api/games/:gameId/zip-url and falls back to the same Drive link.
 * Replace the API or this fallback with your real endpoint later.
 */
export async function getGameZipUrl(gameId: string): Promise<string> {
  try {
    const res = await fetch(`/api/games/${gameId}/zip-url`);
    if (res.ok) {
      const data = (await res.json()) as { zipUrl?: string };
      if (typeof data?.zipUrl === "string" && data.zipUrl) {
        return data.zipUrl;
      }
    }
  } catch {
    // Offline or API not available
  }
  return getDefaultZipUrl();
}

function toGameConfig(
  meta: GameLoaderMeta,
  build: {
    baseUrl: string;
    loaderUrl: string;
    dataUrl: string;
    frameworkUrl: string;
    codeUrl: string;
    templateDataUrl: string;
    revoke?: () => void;
  }
): GameConfig {
  return {
    id: meta.id,
    name: meta.name,
    description: meta.description,
    category: meta.category,
    thumbnail:
      meta.thumbnail ||
      (build.templateDataUrl
        ? `${build.templateDataUrl.replace(/\/$/, "")}/unity-logo-dark.png`
        : "/TemplateData/unity-logo-dark.png"),
    buildUrl: build.baseUrl,
    loaderUrl: build.loaderUrl,
    dataUrl: build.dataUrl,
    frameworkUrl: build.frameworkUrl,
    codeUrl: build.codeUrl,
    templateDataUrl: build.templateDataUrl,
    companyName: "DefaultCompany",
    productName: meta.name,
    productVersion: "0.1",
    revokeBlobUrls: build.revoke,
  };
}

/**
 * Downloads the game zip from the given URL, extracts it in the browser, and returns
 * a full GameConfig ready to pass to UnityWebGL. Call revokeBlobUrls when leaving the game.
 */
export async function loadGameFromZip(
  zipUrl: string,
  meta: GameLoaderMeta,
  options?: { useUncompressed?: boolean }
): Promise<GameConfig> {
  const build = await loadUnityConfigFromZip(zipUrl, {
    useUncompressed: options?.useUncompressed ?? useUncompressed,
  });
  return toGameConfig(meta, build);
}
