const { app, session, globalShortcut} = require('electron')
require('path');
const MainWindow = require('./MainWindow')

function createWindow () {
    let main_window = new MainWindow({
        url: 'https://sr.mihoyo.com/cloud/#/'
    });
    app.on('window-all-closed', () => {
        if (process.platform !== 'darwin') {
            app.quit()
        }
    })

    return main_window;
}

function main(){
    let main_window = null// 主窗口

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

        main_window = createWindow()
    })
}

main()
