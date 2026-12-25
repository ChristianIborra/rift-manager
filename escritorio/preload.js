const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('rm', { full: b => ipcRenderer.send('full', b), size: s => ipcRenderer.send('size', s), images: () => ipcRenderer.invoke('images') });
