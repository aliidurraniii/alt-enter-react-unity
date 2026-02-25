import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Box, Button, Spinner, Text } from "@libs/design";
import { loadUnityConfigFromManifest } from "@libs/service-providers";
import { getGameZipUrl, loadGameFromZip } from "../../../services/game-loader";
import { UnityWebGL } from "../components";
import { GAMES } from "../data";
import type { GameConfig } from "../types";

const CURRENT_MANIFEST_URL = "/games/current/manifest.json";
const useUncompressed =
  typeof import.meta.env?.VITE_UNITY_UNCOMPRESSED !== "undefined" &&
  String(import.meta.env.VITE_UNITY_UNCOMPRESSED) === "1";

function toGameConfig(
  gameId: string,
  meta: { name: string; description: string; category: GameConfig["category"]; thumbnail: string } | null,
  build: { baseUrl: string; loaderUrl: string; dataUrl: string; frameworkUrl: string; codeUrl: string; templateDataUrl: string },
  revoke?: () => void,
): GameConfig {
  return {
    id: gameId,
    name: meta?.name ?? "Game",
    description: meta?.description ?? "",
    category: meta?.category ?? "adventure",
    thumbnail:
      (meta?.thumbnail ?? `${build.templateDataUrl}/unity-logo-dark.png`.replace(/\/$/, '')) ||
      '/TemplateData/unity-logo-dark.png',
    buildUrl: build.baseUrl,
    loaderUrl: build.loaderUrl,
    dataUrl: build.dataUrl,
    frameworkUrl: build.frameworkUrl,
    codeUrl: build.codeUrl,
    templateDataUrl: build.templateDataUrl,
    companyName: "DefaultCompany",
    productName: meta?.name ?? "Game",
    productVersion: "0.1",
    revokeBlobUrls: revoke,
  };
}

export const GamePlay = () => {
  const navigate = useNavigate();
  const { gameId } = useParams<{ gameId: string }>();
  const [config, setConfig] = useState<GameConfig | null>(null);
  const [error, setError] = useState<string | null>(null);

  const game = GAMES.find((g) => g.id === gameId);

  useEffect(() => {
    let cancelled = false;
    setError(null);
    setConfig(null);

    const load = async () => {
      if (!gameId) return;

      // Zip URL from API: call API to get zip URL, then download, extract, run
      if (game?.loadFromApi) {
        try {
          const zipUrl = await getGameZipUrl(gameId);
          if (cancelled) return;
          const cfg = await loadGameFromZip(
            zipUrl,
            {
              id: game.id,
              name: game.name,
              description: game.description,
              category: game.category,
              thumbnail: game.thumbnail,
            },
            { useUncompressed },
          );
          if (cancelled) return;
          setConfig(cfg);
        } catch (e) {
          if (cancelled) return;
          setError(e instanceof Error ? e.message : "Failed to load game from zip");
        }
        return;
      }

      // Zip URL from config (direct zipUrl): download zip, extract in browser, run build
      if (game?.zipUrl) {
        try {
          const cfg = await loadGameFromZip(
            game.zipUrl,
            {
              id: game.id,
              name: game.name,
              description: game.description,
              category: game.category,
              thumbnail: game.thumbnail,
            },
            { useUncompressed },
          );
          if (cancelled) return;
          setConfig(cfg);
        } catch (e) {
          if (cancelled) return;
          setError(e instanceof Error ? e.message : "Failed to load game from zip");
        }
        return;
      }

      // Single-slot mode: load from manifest written by unzip-game.js --single
      if (gameId === "current") {
        try {
          const build = await loadUnityConfigFromManifest(CURRENT_MANIFEST_URL, {
            useUncompressed,
          });
          if (cancelled) return;
          setConfig(
            toGameConfig(
              "current",
              game ? { name: game.name, description: game.description ?? "", category: game.category, thumbnail: game.thumbnail } : null,
              build,
            ),
          );
        } catch (e) {
          if (cancelled) return;
          setError(
            e instanceof Error
              ? e.message
              : "No current game loaded. Run: npm run game:unzip -- <zip> <id> --single",
          );
        }
        return;
      }

      // Regular per-game build (already extracted and configured)
      if (game) {
        setConfig(game);
      } else {
        setError("Game not found");
      }
    };

    void load();

    return () => {
      cancelled = true;
    };
  }, [gameId, game]);

  if (error) {
    return (
      <Box
        minH="100vh"
        display="flex"
        flexDirection="column"
        alignItems="center"
        justifyContent="center"
        p={6}
        bg="slate.50"
      >
        <Text color="red.600" mb={4}>
          {error}
        </Text>
        <Button onClick={() => navigate(-1)} variant="outline">
          ← Back
        </Button>
      </Box>
    );
  }

  if (!config) {
    return (
      <Box
        minH="100vh"
        display="flex"
        flexDirection="column"
        alignItems="center"
        justifyContent="center"
        p={6}
        bg="slate.50"
      >
        <Spinner size="lg" />
        <Text mt={4}>Loading game...</Text>
      </Box>
    );
  }

  return (
    <UnityWebGL
      gameConfig={config}
      onBack={() => navigate(gameId === "current" ? "/game" : `/game/${gameId}`)}
    />
  );
};
