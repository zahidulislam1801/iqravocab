const { app, BrowserWindow, shell, protocol, session, net } = require('electron');
const path = require('path');
const { pathToFileURL } = require('url');
const HOST = 'iqravocab.pages.dev';

/* The app keeps its web address (so saved progress and login stay), but its files are read from this PC. */
function serveLocal() {
  protocol.handle('https', (req) => {
    const u = new URL(req.url);
    if (u.hostname === HOST && req.method === 'GET') {
      let p = decodeURIComponent(u.pathname).slice(1) || 'index.html';
      if (p === 'sw.js') return new Response('', { status: 404 });
      const file = path.join(__dirname, p);
      if (file.startsWith(__dirname)) {
        return net.fetch(pathToFileURL(file).toString()).catch(() => new Response('', { status: 404 }));
      }
    }
    return net.fetch(req, { bypassCustomProtocolHandlers: true });
  });
}

function createWindow() {
  const win = new BrowserWindow({
    width: 1280, height: 800, minWidth: 380, minHeight: 600, show: false,
    autoHideMenuBar: true, backgroundColor: '#f8f2e4',
    icon: path.join(__dirname, 'icon.png')
  });
  win.once('ready-to-show', () => { win.maximize(); win.show(); });
  win.webContents.setWindowOpenHandler(({ url }) => {
    if (/^https?:/i.test(url)) shell.openExternal(url);
    return { action: 'deny' };
  });
  win.webContents.on('will-prevent-unload', (event) => event.preventDefault());
  win.loadURL('https://' + HOST + '/');
}

app.whenReady().then(async () => {
  await session.defaultSession.clearStorageData({ storages: ['serviceworkers'] });
  serveLocal();
  createWindow();
});
app.on('window-all-closed', () => app.quit());
