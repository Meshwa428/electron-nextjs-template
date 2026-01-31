// Generic IPC Events Type Definition

export interface IElectronAPI {
  ping: () => Promise<string>;
  getAppVersion: () => Promise<string>;
  db: {
    // Define your DB method types here
  };
}

declare global {
  interface Window {
    electronAPI: IElectronAPI;
  }
}