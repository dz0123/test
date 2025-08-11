// All of the Node.js APIs are available in the preload process.
// It has the same sandbox as a Chrome extension.
window.addEventListener('DOMContentLoaded', () => {
  // In this example, we don't need to expose any specific Node.js APIs
  // to the renderer process, but this is where you would do it.
  // For example, you could use contextBridge to expose a safe, limited API.
  //
  // const { contextBridge, ipcRenderer } = require('electron')
  //
  // contextBridge.exposeInMainWorld('myAPI', {
  //   loadPreferences: () => ipcRenderer.invoke('load-prefs')
  // })
});
