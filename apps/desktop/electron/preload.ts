import { contextBridge } from 'electron';

// Expose a minimal, typed API to the renderer.
// The renderer is sandboxed; this is the only bridge between
// the React UI and the Electron main process.
contextBridge.exposeInMainWorld('remaagro', {
  platform: process.platform,
  versions: {
    node: process.versions.node,
    chrome: process.versions.chrome,
    electron: process.versions.electron,
  },
});
