const { app, BrowserWindow, session, globalShortcut} = require('electron')

// 主窗口
let win = null

function createWindow () {
    win = new BrowserWindow({
        frame: true,
        fullscreen: false,
        webPreferences: {
            nodeIntegration: true,
            contextIsolation: false,
            sandbox: false
        }
    });
    win.loadURL('https://sr.mihoyo.com/cloud/#/')
        .catch(err => console.log(err));

    win.removeMenu()
}

app.commandLine.appendSwitch('disable-features', 'PointerLockOptions')

app.whenReady().then(() => {
    globalShortcut.register('CommandOrControl+Shift+Q', () => {
        app.quit();
    });

    globalShortcut.register('Alt+Enter', () => {
        if (win) {
            win.setFullScreen(!win.isFullScreen())
        }
    })

    session.defaultSession.setPermissionRequestHandler((webContents, permission, callback) => {
        if (permission === 'pointerLock') {
            callback(true)
        } else{
            callback(false)
        }
    })

    createWindow()
})
