<<<<<<< HEAD
const { contextBridge, ipcRenderer, clipboard } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
  checkUrl: (url) => ipcRenderer.invoke('check-url', url),
  pasteFromClipboard: () => clipboard.readText()
});
=======
const { contextBridge, ipcRenderer, clipboard } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
  checkUrl: (url) => ipcRenderer.invoke('check-url', url),
  pasteFromClipboard: () => clipboard.readText()
});
>>>>>>> f288de6 (Added all project files and folders)
