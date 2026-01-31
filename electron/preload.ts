import { contextBridge, ipcRenderer } from 'electron';

// Expose protected methods that allow the renderer process to use
// the ipcRenderer without exposing the entire object
contextBridge.exposeInMainWorld('electronAPI', {
  // Example Generic API
  ping: () => ipcRenderer.invoke('app:ping'),
  
  // System
  getAppVersion: () => ipcRenderer.invoke('app:get-version'),
  
  // Database (Generic)
  db: {
    // Add your generic DB methods here
    // e.g., query: (sql: string) => ipcRenderer.invoke('db:query', sql),
  }
});
