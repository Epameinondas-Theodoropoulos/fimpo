/* eslint-disable no-debugger */
import { Injectable } from '@angular/core';

// If you import a module but never use any of the imported values other than as TypeScript types,
// the resulting javascript file will look as if you never imported the module at all.
import { ipcRenderer, webFrame, contextBridge } from 'electron';
import * as childProcess from 'child_process';
import * as fs from 'fs';

@Injectable({
  providedIn: 'root'
})
export class ElectronService {
  ipcRenderer: typeof ipcRenderer | undefined;
  webFrame: typeof webFrame | undefined;
  childProcess: typeof childProcess | undefined;
  contextBridge: typeof contextBridge | undefined;
  fs: typeof fs | undefined;

  constructor() {
    console.log('--------------------------');
    console.log('ElectronService START');
    console.log('--------------------------');

    // Conditional imports
    if (this.isElectron) {
      this.ipcRenderer = window.require('electron').ipcRenderer;
      this.webFrame = window.require('electron').webFrame;
      this.contextBridge = window.require('electron').contextBridge;

      this.fs = window.require('fs');

      this.childProcess = window.require('child_process');
      if (this.childProcess) {
        this.childProcess.exec('node -v', (error, stdout, stderr) => {
          if (error) {
            console.error(`error: ${error.message}`);
            return;
          }
          if (stderr) {
            console.error(`stderr: ${stderr}`);
            return;
          }
          console.log(`stdout:\n${stdout}`);
        });
      } else {
        throw Error('Child process is undefined');
      }


      // Notes :
      // * A NodeJS's dependency imported with 'window.require' MUST BE present in `dependencies` of both `app/package.json`
      // and `package.json (root folder)` in order to make it work here in Electron's Renderer process (src folder)
      // because it will loaded at runtime by Electron.
      // * A NodeJS's dependency imported with TS module import (ex: import { Dropbox } from 'dropbox') CAN only be present
      // in `dependencies` of `package.json (root folder)` because it is loaded during build phase and does not need to be
      // in the final bundle. Reminder : only if not used in Electron's Main process (app folder)

      // If you want to use a NodeJS 3rd party deps in Renderer process,
      // ipcRenderer.invoke can serve many common use cases.
      // https://www.electronjs.org/docs/latest/api/ipc-renderer#ipcrendererinvokechannel-args
    }
  }

  get isElectron(): boolean {
    // console.log('window.process: ', window.process);
    return !!(window && window.process && window.process.type);
  }

  nativeConfirm(message: any): any {
    console.log('---native_confirm sendSync');
    return this.ipcRenderer?.sendSync('native_confirm', message);
  }

  nativeAlert(message: any): any {
    console.log('---native_alert sendSync');
    return this.ipcRenderer?.sendSync('native_alert', message);
  }
}
