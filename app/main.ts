import { app, BrowserWindow, screen, Menu, MenuItemConstructorOptions, dialog, ipcMain, ipcRenderer, protocol, nativeTheme, globalShortcut } from 'electron';
import * as path from 'path';
import * as fs from 'fs';
import { start_bridge, bind_window_bridge } from './bridge.js'
import { bind_window_native_functions } from './native_functions.js';
const Store = require('electron-store');
import * as contextMenu from 'electron-context-menu';
import * as os from 'os';
import { menu_template } from './menu_template.js';
import { environment } from '../src/environments/environment.js';
export const STORE = new Store();
export let win: BrowserWindow | null = null;
const isMac = os.platform() === "darwin";
const isWindows = os.platform() === "win32";
const isLinux = os.platform() === "linux";



const { exec } = require('child_process');

start_bridge();

const menuItems: MenuItemConstructorOptions[] = [
  {
    label: 'File',
    submenu: [
      {
        label: 'Dev Tools',

        click: () => {
          console.log('Open Dev Tools', win)
          if (win) {
            win.webContents.openDevTools();
          }
        }
      },
    ]
  },

]


function save_window_size() {
  const saveable: boolean = STORE.get('savable');
  if (!saveable)
    return;
  let bounds = win?.getBounds();
  let windowState = {
    ...bounds,
    isMaximized: win?.isMaximized()
  }
  STORE.set('windowPosState', windowState);
  let windowStateGet = STORE.get('windowPosState');
  // console.log('================> windowStateGet: ', windowStateGet);
  // console.log('================>app.getPath: ', app.getPath('userData'));
}

// Scheme must be registered before the app is ready
protocol.registerSchemesAsPrivileged([
  { scheme: 'fimpo-app', privileges: { secure: true, standard: true } }
])

// Menu.setApplicationMenu(Menu.buildFromTemplate(menu_template));

const menu = Menu.buildFromTemplate(menuItems);
Menu.setApplicationMenu(menu);

const args = process.argv.slice(1),
  serve = args.some(val => val === '--serve');

function createWindow(): BrowserWindow {

  const size = screen.getPrimaryDisplay().workAreaSize;

  // Create the browser window.
  win = new BrowserWindow({
    x: 0,
    y: 0,
    width: size.width,
    height: size.height,
    webPreferences: {
      nodeIntegration: true,
      allowRunningInsecureContent: (serve),
      contextIsolation: false,  // false if you want to run e2e test with Spectron
      webSecurity: environment.production
    },

  });

  nativeTheme.themeSource = 'system';

  if (serve) {
    const debug = require('electron-debug');
    debug();
    require('electron-reloader')(module);
    win.loadURL('http://localhost:4200').then(resp => {
      // Opens Chrome/Firefox Dev tools
      win?.webContents.openDevTools();
    })
  } else {
    // Path when running electron executable
    let pathIndex = './index.html';
    if (fs.existsSync(path.join(__dirname, '../dist/index.html'))) {
      // Path when running electron in local folder
      pathIndex = '../dist/index.html';
    }

    const url = new URL(path.join('file:', __dirname, pathIndex));
    console.log('__dirname: ', __dirname)
    console.log('pathIndex: ', pathIndex)
    console.log('Not Serve url: ', url)
    win.loadURL(url.href);
  }

  // Emitted when the window is closed.
  win.on('closed', () => {
    // Dereference the window object, usually you would store window
    // in an array if your app supports multi windows, this is the time
    // when you should delete the corresponding element.
    win = null;
  });


  // Opens Chrome/Firefox Dev tools
  win.webContents.openDevTools();
  // const url = require("url");
  // win.loadURL(url.format({
  //   pathname: path.join(__dirname, "../dist/index.html"), // relative path to the HTML-file
  //   protocol: "file:",
  //   slashes: true
  // }));

  // remove the menu ( works for windows! )
  // win.removeMenu();

  //  make the refresh shortcuts blank
  // electronLocalshortcut.register(win, ['CommandOrControl+R', 'CommandOrControl+Shift+R', 'F5'], () => { })
  globalShortcut.register('CommandOrControl+R', () => { })
  globalShortcut.register('CommandOrControl+Shift+R', () => { })

  win.setSize(1024, 768);
  win.setResizable(true);
  win.setMaximizable(false);

  //initialize the bridge window
  bind_window_bridge(win);

  // save the window state on resize , move, etc
  win.on('resize', save_window_size);
  win.on('move', save_window_size);

  win.webContents.on('did-finish-load', function (resp: any) {
    console.log("----did-finish-load-----");
    console.log('---------' + resp.toString('utf8') + '---------');
    if (win) {
      bind_window_native_functions(win);
    }
  });

  win.setTitle('Fimbo'); // replaced by index.html text'

  let icon: string = '';
  switch (os.platform()) {
    case 'win32': icon = path.resolve(__dirname, '../src/assets/icons', 'fimpo-no-text.ico'); break;
    case 'darwin': icon = path.resolve(__dirname, 'img', 'icon.icns'); break;
    case 'linux': icon = path.resolve(__dirname, 'img', 'icon.png'); break;
  }
  //set the app icon and icon in the window
  win.setIcon(icon);
  return win;
}

// function handleSetTitle(event, title) {
//   debugger;
//   const webContents = event.sender
//   // const win = BrowserWindow.fromWebContents(webContents)

//   //changes the window name
//   win.setTitle(title);
// }

// function handleFileOpen(event, data) {
//   console.log('pong');
//   console.log(event);
//   debugger;
//   return 'take back: Pong'
// }

try {
  // This method will be called when Electron has finished
  // initialization and is ready to create browser windows.
  // Some APIs can only be used after this event occurs.
  // Added 400 ms to fix the black background issue while using transparent window. More detais at https://github.com/electron/electron/issues/15947
  app.on('ready', () => {
    // ipcMain.on('set-title', handleSetTitle)
    // ipcMain.handle('ping', handleFileOpen);
    setTimeout(createWindow, 400);
  });

  // Quit when all windows are closed.
  app.on('window-all-closed', () => {
    // On OS X it is common for applications and their menu bar
    // to stay active until the user quits explicitly with Cmd + Q
    if (process.platform !== 'darwin') {
      app.quit();
    }
  });

  app.on('activate', () => {
    // On OS X it's common to re-create a window in the app when the
    // dock icon is clicked and there are no other windows open.
    if (win === null) {
      createWindow();
    }
  });

  // set the about panel
  app.setAboutPanelOptions({
    applicationName: require('../package.json').name,
    applicationVersion: require('../package.json').version,
    version: require('../package.json').build_number,
    credits: require('../package.json').description,
    copyright: "Copyright © 2023 " + require('../package.json').name,
    website: require('../package.json').website
  });
} catch (e) {
  // Catch Error
  // throw e;
}


// UNIQUE IDENTIFIER EXAMPLE
// const os = require('os');
// const crypto = require('crypto');

// // Generate a unique machine identifier based on system attributes
// function generateMachineIdentifier() {
//   const cpuId = os.cpus()[0].model;
//   const macAddress = os.networkInterfaces().eth0[0].mac; // Replace 'eth0' with your network interface name
//   const diskSerial = '...'; // Fetch the disk serial number using an appropriate library or method

//   const combinedData = `${cpuId}${macAddress}${diskSerial}`;

//   // Use a hashing algorithm to create a unique identifier
//   const identifier = crypto.createHash('sha256').update(combinedData).digest('hex');

//   return identifier;
// }

// // Usage
// const machineIdentifier = generateMachineIdentifier();
// console.log(machineIdentifier);
