const { BrowserWindow } = require('electron');

class MainWindow extends BrowserWindow{
    constructor(options = {}){
        super({
            frame: true,//去除边框
            fullscreen: false,//不全屏
            webPreferences: {
                nodeIntegration: true,//不启用node沙盒
                contextIsolation: false,//不启用上下文隔离
                sandbox: false//不开启沙盒
            }
        });
    }
}

module.exports = MainWindow;