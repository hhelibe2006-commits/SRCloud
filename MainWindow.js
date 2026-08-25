const { BrowserWindow ,app, screen} = require('electron');
const FloatBall = require('./float-ball/FloatBall');

function getLargestDisplay(){
    const displays = screen.getAllDisplays();
    if(displays.length === 0){
        return null;
    }

    let maxSize = 0
    let largest = null
    for (const display of displays){
        const size = display.size.height*display.size.width;
        if (size > maxSize){
            maxSize = size
            largest = display
        }
    }
    return largest.size
}

class MainWindow extends BrowserWindow{
    constructor(options = {}){
        const workAreaSize = getLargestDisplay();
        const width = Math.floor(workAreaSize.width*2/3);
        const height = Math.floor(workAreaSize.height*3/4);
        super({
            width: width,
            height: height,
            frame: true,//去除边框
            fullscreen: false,//不全屏
            webPreferences: {
                nodeIntegration: true,//不启用node沙盒
                contextIsolation: false,//不启用上下文隔离
                sandbox: false//不开启沙盒
            }
        });
        this.url = options.url;

        this.loadURL(this.url)
            .then(() => {
                this.createFloatBall()
            })
            .catch((err) => console.log(err));

        // this.on('close', () => {
        //     if(this.floatBall){
        //         this.floatBall.destroy();
        //     }
        // })

        this.removeMenu()//移除菜单栏
    }

    createFloatBall(){
        new FloatBall({parentWindow:this});
    }
}

module.exports = MainWindow;