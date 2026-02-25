import { useEffect, useRef, useState } from 'react';
import { Box, Button, HStack, Text, VStack } from '@chakra-ui/react';
import type { GameConfig } from '../../types';

type UnityWebGLProps = {
  gameConfig: GameConfig;
  onBack?: () => void;
};

type UnityInstance = {
  Quit: () => void;
  SetFullscreen?: (value: number) => void;
};

export const UnityWebGL = ({ gameConfig, onBack }: UnityWebGLProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [progress, setProgress] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const unityInstanceRef = useRef<UnityInstance | null>(null);

  // Revoke blob URLs only when user clicks Back, not on unmount (React Strict Mode
  // unmounts then remounts, which would revoke and break the remounted instance).
  const handleBack = () => {
    gameConfig.revokeBlobUrls?.();
    onBack?.();
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !gameConfig) return;

    function unityShowBanner(msg: string, type: string) {
      if (type === 'error') {
        setError(msg);
      }
    }

    const config = {
      buildUrl: gameConfig.buildUrl,
      loaderUrl: gameConfig.loaderUrl,
      dataUrl: gameConfig.dataUrl,
      frameworkUrl: gameConfig.frameworkUrl,
      codeUrl: gameConfig.codeUrl,
      companyName: gameConfig.companyName,
      productName: gameConfig.productName,
      productVersion: gameConfig.productVersion,
      arguments: [],
      showBanner: unityShowBanner,
    };

    const script = document.createElement('script');
    script.src = gameConfig.loaderUrl;
    script.async = true;
    script.onload = () => {
      if (typeof createUnityInstance !== 'function') {
        setError('Unity loader failed to load');
        setLoading(false);
        return;
      }

      createUnityInstance(canvas, config, (p) => {
        setProgress(Math.round(p * 100));
      })
        .then((instance) => {
          unityInstanceRef.current = instance as UnityInstance;
          setLoading(false);
        })
        .catch((message: unknown) => {
          setError(String(message));
          setLoading(false);
        });
    };
    script.onerror = () => {
      setError('Failed to load Unity loader');
      setLoading(false);
    };

    document.body.appendChild(script);
    return () => {
      const instance = unityInstanceRef.current;
      unityInstanceRef.current = null;
      if (instance?.Quit) {
        try {
          instance.Quit();
        } catch {
          // ignore teardown errors
        }
      }
      script.remove();
      // Do NOT revoke blob URLs here — effect cleanup can run on re-run/Strict Mode
      // and would revoke while Unity is still fetching. Revoke only on unmount (see effect above).
    };
  }, [gameConfig]);

  const handleFullscreen = () => {
    const instance = unityInstanceRef.current;
    if (instance?.SetFullscreen) {
      instance.SetFullscreen(1);
    }
  };

  if (error) {
    return (
      <Box
        minH="100vh"
        display="flex"
        flexDirection="column"
        alignItems="center"
        justifyContent="center"
        gap={6}
        p={6}
        bg="#1a1a1a"
        color="#ff6b6b"
      >
        <Text fontSize="lg">Error loading Unity game: {error}</Text>
        {onBack && (
          <Button onClick={handleBack} colorScheme="gray" variant="solid">
            ← Back
          </Button>
        )}
      </Box>
    );
  }

  return (
    <Box
      position="fixed"
      inset={0}
      display="flex"
      flexDirection="column"
      alignItems="center"
      justifyContent="center"
      bg="#231F20"
    >
      <Box
        as="canvas"
        ref={canvasRef}
        id="unity-canvas"
        width={960}
        height={600}
        tabIndex={-1}
        bg="#231F20"
      />
      {loading && (
        <VStack
          position="absolute"
          left="50%"
          top="50%"
          transform="translate(-50%, -50%)"
          gap={4}
          alignItems="center"
        >
          <Box
            w="154px"
            h="130px"
            style={{
              backgroundImage: "url('/TemplateData/unity-logo-dark.png')",
              backgroundRepeat: 'no-repeat',
              backgroundPosition: 'center',
            }}
          />
          <Box w="141px" h="18px" position="relative" overflow="hidden" bg="#333" borderRadius="full">
            <Box
              h="full"
              bg="#6366F1"
              borderRadius="full"
              transition="width 0.2s"
              width={`${progress}%`}
            />
          </Box>
          <Text color="white" fontSize="sm">
            Loading... {progress}%
          </Text>
        </VStack>
      )}
      {!loading && (
        <HStack
          position="absolute"
          bottom={4}
          left="50%"
          transform="translateX(-50%)"
          gap={3}
          zIndex={1}
        >
          {onBack && (
            <Button
              size="sm"
              variant="outline"
              colorScheme="gray"
              color="white"
              borderColor="gray.500"
              onClick={handleBack}
            >
              ← Back
            </Button>
          )}
          <Button
            size="sm"
            colorScheme="blue"
            onClick={handleFullscreen}
          >
            Fullscreen
          </Button>
        </HStack>
      )}
    </Box>
  );
};
