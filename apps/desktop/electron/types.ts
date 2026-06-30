// Global type declarations for the renderer (loaded via preload)
// Extend the Window interface so the React app can use
// `window.remaagro` with full IntelliSense.

export { };

declare global {
  interface Window {
    remaagro: {
      platform: NodeJS.Platform;
      versions: {
        node: string;
        chrome: string;
        electron: string;
      };
    };
  }
}
