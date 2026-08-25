const {contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('floatBallAPI',{
    click: (action)=>ipcRenderer.send('float-ball-click', action)
})