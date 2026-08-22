const { app, session, globalShortcut} = require('electron')
require('path');
const FloatBall = require('./float-ball/FloatBall')
const MainWindow = require('./MainWindow')
// 主窗口
let main_window = null
let floatBall = null

function createWindow () {
    main_window = new MainWindow();
    main_window.loadURL('https://sr.mihoyo.com/cloud/#/')
        .then(() => {
            floatBall = new FloatBall({
                onClick: () => {
                    console.log('floatBall click')
                }
            })
        })
        .catch(err => console.log(err));
    main_window.removeMenu()
    app.on('window-all-closed', () => {
        if (process.platform !== 'darwin') {
            app.quit()
        }
        floatBall.destroy()
    })
}

app.commandLine.appendSwitch('disable-features', 'PointerLockOptions')

app.whenReady().then(() => {
    globalShortcut.register('CommandOrControl+Shift+Q', () => {
        app.quit();
    });

    globalShortcut.register('Alt+Enter', () => {
        if (main_window) {
            main_window.setFullScreen(!main_window.isFullScreen())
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
