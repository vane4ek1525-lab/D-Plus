const {app,BrowserWindow}=require('electron');

app.whenReady().then(()=>{
  const w=new BrowserWindow({
    width:1100,
    height:760,
    icon:__dirname+'/app/icon.png',
    autoHideMenuBar:true,
    webPreferences:{
      contextIsolation:true,
      nodeIntegration:false,
      sandbox:true,
      webSecurity:true,
      allowRunningInsecureContent:false,
      webviewTag:false
    }
  });
  w.webContents.setWindowOpenHandler(()=>({action:'deny'}));
  w.webContents.on('will-navigate',(event,url)=>{
    if(!url.startsWith('file://')) event.preventDefault();
  });
  w.loadFile('app/index.html');
});

app.on('window-all-closed',()=>app.quit());
