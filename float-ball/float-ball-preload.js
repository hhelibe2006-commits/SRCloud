const {contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInIsolatedWorld('floatBallAPI',{
    click: ()=>ipcRenderer.send('float-ball-click')
})