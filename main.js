const {app,BrowserWindow}=require('electron');
app.whenReady().then(()=>{const w=new BrowserWindow({width:1100,height:760,icon:__dirname+'/app/icon.png',autoHideMenuBar:true});w.loadFile('app/index.html')});
app.on('window-all-closed',()=>app.quit());
