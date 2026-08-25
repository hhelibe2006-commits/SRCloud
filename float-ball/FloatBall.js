const { BrowserWindow, ipcMain } = require('electron')
const path = require('path')

class FloatBall {
    /*
    *悬浮球类
    */
    constructor (options = {}) {
        this.parentWindow = options.parentWindow || null
        this.width = options.width || 200;
        this.height = options.height || 300;
        this.htmlPath = options.htmlPath || path.join(__dirname, './float-ball.html');// 加载哪个html文件
        this.onClick = options.onClick || null;

        // const { screen } = require('electron');
        // const primaryDisplay = screen.getPrimaryDisplay();
        // const { workArea } = primaryDisplay;
        // this.x = options.x ?? (workArea.x + workArea.width - this.width -20);
        // this.y = options.y ?? (workArea.y + workArea.height - this.height -20);
        let baseX,baseY,baseWidth,baseHeight;
        if(this.parentWindow){
            const parentBounds = this.parentWindow.getBounds()
            baseX = parentBounds.x
            baseY = parentBounds.y
            baseWidth = parentBounds.width
            baseHeight = parentBounds.height
        }else{
            const{screen}=require('electron');
            const primaryDisplay = screen.getPrimaryDisplay();
            const { workArea }=primaryDisplay;
            baseWidth = workArea.width;
            baseHeight = workArea.height;
            baseX=workArea.x;
            baseY=workArea.y;
        }

        this.x = options.x ?? (baseX + baseWidth - this.width - 20);
        this.y = options.y ?? (baseY + baseHeight -this.height -20);

        this.window = null
        this._createWindow();
        ipcMain.on('float-ball-menu-click', (envent, cation)=>{
            this.handleMenuAction(cation);
        })
    }

    handleMenuAction(action) {
        switch(action) {
            case 'fullscreen':
                if (this.parentWindow) {
                    this.parentWindow.setFullScreen(!this.parentWindow.isFullScreen());
                }
                break;
            case 'volume':
                break;
            case 'exit':
                app.quit();
                break;
            default:
                console.log('未知操作:', action);
        }
    }

    _createWindow () {
        this.window = new BrowserWindow({
            parent: this.parentWindow,
            width: this.width,
            height: this.height,
            x: this.x,
            y: this.y,
            frame: false,//去除边框
            transparent: true,//透明化
            skipTaskbar: true,//去除任务栏
            resizable: false,//不可改变大小
            movable: true,//可以移动
            hasShadow: false,//去阴影
            webPreferences: {//渲染悬浮球
                preload: path.join(__dirname, 'float-ball-preload.js'),//指定预加载脚本
                contextIsolation: true,//启用上下文隔离
                nodeIntegration: false,//禁止渲染进程使用Node.js API
            }
        });

        this.window.loadFile(this.htmlPath);

        ipcMain.on('float-ball-click', () => {//主electron进程监控float-ball-click信号，如果存在事件则触发
            if (this.onClick){
                this.onClick()
            }
        });

        this.window.on('closed', () => {//一旦窗口关闭，将window设为null，释放内存
            this.window = null;
        })
    }

    show(){//显示
        if (this.window){
            this.window.show();
        }
    }

    hide() {//隐藏
        if(this.window){
            this.window.hide();
        }
    }

    toggle(){//切换显示
        if (this.window.isVisible()){
            this.hide()
        }else{
            this.show()
        }
    }

    setPosition(x, y) {//设置窗口位置
        if(this.window){
            this.window.setPosition(x, y);
        }
    }

    getPosition() {//获取窗口位置
        return this.window ? this.window.getPosition() : [this.x, this.y];
    }

    destroy() {//销毁窗口
        if (this.window){
            this.window.destroy();
            this.window = null;
        }
        ipcMain.removeAllListeners('float-ball-click');
    }
}

module.exports = FloatBall;
