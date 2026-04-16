const { app, BrowserWindow, globalShortcut } = require('electron');

app.disableHardwareAcceleration();

let win;

function createWindow() {
  win = new BrowserWindow({
    width: 450,
    height: 300,
    frame: false,
    alwaysOnTop: true,
    transparent: true,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true
    }
  });

  win.setVisibleOnAllWorkspaces(true, { visibleOnFullScreen: true });
  win.setAlwaysOnTop(true, 'screen-saver');
  win.loadURL('https://pakshaheens.com');

  // INJECT CSS & DRAG HANDLE (Keeping it clean & draggable)
  win.webContents.on('did-finish-load', () => {
    win.webContents.executeJavaScript(`
      const dragDiv = document.createElement('div');
      dragDiv.style.position = 'fixed'; dragDiv.style.top = '0'; dragDiv.style.left = '0';
      dragDiv.style.width = '100%'; dragDiv.style.height = '30px'; dragDiv.style.zIndex = '99999';
      dragDiv.style.webkitAppRegion = 'drag'; document.body.appendChild(dragDiv);
    `);
    win.webContents.insertCSS(`::-webkit-scrollbar { display: none !important; } html, body { -webkit-app-region: no-drag !important; overflow-y: overlay !important; }`);
  });
}

app.whenReady().then(() => {
  createWindow();

  // --- THE NEW MINIMALIST SHORTCUTS ---

  // 1. FORCE QUIT (Command+Shift+X)
  // This kills the app completely.
  globalShortcut.register('Command+Shift+X', () => {
    app.quit();
  });

  // 2. INVISIBLE / SHOW TOGGLE (Command+Shift+I)
  // This is your primary way to "hide" it without quitting.
  globalShortcut.register('Command+Shift+I', () => {
    if (win) {
      win.isVisible() ? win.hide() : win.show();
    }
  });

  // 3. ENLARGE / SMALL TOGGLE (Command+Shift+F)
  globalShortcut.register('Command+Shift+F', () => {
    if (win) {
      const [w, h] = win.getSize();
      if (w === 450) {
        win.setSize(900, 600); 
      } else {
        win.setSize(450, 300);
      }
    }
  });
});

app.on('will-quit', () => {
  globalShortcut.unregisterAll();
});