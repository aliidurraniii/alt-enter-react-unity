declare global {
  function createUnityInstance(
    canvas: HTMLCanvasElement,
    config: Record<string, unknown>,
    onProgress?: (progress: number) => void,
  ): Promise<{ SetFullscreen: (value: number) => void; Quit: () => void }>;
}

export {};
