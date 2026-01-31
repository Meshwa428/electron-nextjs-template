import { app, BrowserWindow, ipcMain, Menu } from 'electron';
import path from 'path';
import { initDatabase } from './database/db.js';
import serve from 'electron-serve';

const loadURL = serve({ directory: 'out' });

function createWindow() {
  const win = new BrowserWindow({
    width: 1200,
    height: 800,
    autoHideMenuBar: true,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      nodeIntegration: false,
      contextIsolation: true,
      devTools: !app.isPackaged, // Disable DevTools in production
    },
  });

  // PRODUCTION SECURITY: Remove Menu & Block Shortcuts
  if (app.isPackaged) {
    // Remove the default application menu (removes standard accelerators like Ctrl+R, F11, etc.)
    Menu.setApplicationMenu(null);

    // Safety Net: Block critical shortcuts at the window level
    win.webContents.on('before-input-event', (event, input) => {
      if (
        (input.control && input.shift && input.key.toLowerCase() === 'i') || // Ctrl+Shift+I
        (input.control && input.key.toLowerCase() === 'r') ||              // Ctrl+R
        input.key === 'F12' ||                                             // F12
        input.key === 'F5'                                                 // F5
      ) {
        event.preventDefault();
      }
    });
  }

  if (app.isPackaged) {
    loadURL(win);
  } else {
    win.loadURL('http://localhost:3000');
  }
}

app.whenReady().then(() => {
  initDatabase();
  
  // IPC Listener for testing
  ipcMain.on('message-channel', (event, message) => {
    console.log(`[IPC] Received message: ${message}`);
  });

  createWindow();
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow();
  }
});