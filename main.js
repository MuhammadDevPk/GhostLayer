const { app, BrowserWindow, globalShortcut, ipcMain } = require('electron');

app.disableHardwareAcceleration();

let win;

function createWindow() {
  win = new BrowserWindow({
    width: 450,
    height: 400,
    frame: false,
    transparent: true,
    hasShadow: false,
    alwaysOnTop: true,
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false 
    }
  });

  win.setVisibleOnAllWorkspaces(true, { visibleOnFullScreen: true });
  win.setAlwaysOnTop(true, 'screen-saver');
  win.loadURL('https://pakshaheens.com');

  win.webContents.on('did-finish-load', () => {
    win.webContents.executeJavaScript(`
      if (!document.getElementById('ghost-url-input')) {
        const urlBar = document.createElement('input');
        urlBar.id = 'ghost-url-input';
        urlBar.placeholder = 'Type URL & Enter...';
        // Set initial state
        urlBar.setAttribute('data-visible', 'false');
        urlBar.style = "position:fixed; top:-100px; left:5%; width:90%; height:45px; z-index:100000; background:#1a1a1a; color:white; border:2px solid #444; border-radius:12px; padding:0 15px; transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1); font-family: -apple-system, sans-serif; box-shadow: 0 10px 30px rgba(0,0,0,0.5); outline:none;";
        document.body.appendChild(urlBar);

        urlBar.addEventListener('keydown', (e) => {
          if (e.key === 'Enter') {
            let url = urlBar.value;
            if (!url.startsWith('http')) url = 'https://' + url;
            window.location.href = url;
          }
        });
      }

      // DRAG ANYWHERE LOGIC
      let isDragging = false;
      let offset = { x: 0, y: 0 };
      window.addEventListener('mousedown', (e) => {
        const isInteractive = e.target.closest('a, button, input, textarea, [role="button"]');
        if (!isInteractive) {
          isDragging = true;
          offset = { x: e.screenX - window.screenX, y: e.screenY - window.screenY };
        }
      });
      window.addEventListener('mousemove', (e) => {
        if (isDragging) {
          const { ipcRenderer } = require('electron');
          ipcRenderer.send('window-move', { x: e.screenX - offset.x, y: e.screenY - offset.y });
        }
      });
      window.addEventListener('mouseup', () => { isDragging = false; });
    `);

    win.webContents.insertCSS(`
      ::-webkit-scrollbar { display: none !important; }
      html, body { overflow-y: overlay !important; background: transparent !important; user-select: none; }
    `);
  });
}

ipcMain.on('window-move', (event, { x, y }) => {
  if (win) win.setPosition(Math.floor(x), Math.floor(y));
});

app.whenReady().then(() => {
  createWindow();

  // --- THE IMPROVED TOGGLE ---
  globalShortcut.register('Command+L', () => {
    win.webContents.executeJavaScript(`
      const bar = document.getElementById('ghost-url-input');
      if (bar) {
        const isVisible = bar.getAttribute('data-visible') === 'true';
        if (isVisible) {
          bar.style.top = '-100px';
          bar.setAttribute('data-visible', 'false');
          bar.blur();
        } else {
          bar.style.top = '20px';
          bar.setAttribute('data-visible', 'true');
          bar.focus();
        }
      }
    `);
  });

  globalShortcut.register('Command+Shift+X', () => app.quit());
  globalShortcut.register('Command+Shift+I', () => win.isVisible() ? win.hide() : win.show());
  globalShortcut.register('Command+Shift+F', () => {
    const [w, h] = win.getSize();
    w === 450 ? win.setSize(950, 650) : win.setSize(450, 400);
  });
});

app.on('will-quit', () => globalShortcut.unregisterAll());