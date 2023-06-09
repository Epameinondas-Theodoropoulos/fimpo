"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.bind_window_bridge = exports.start_bridge = void 0;
const electron_1 = require("electron");
const fs = require("fs");
var win;
var python;
var py_buffer = "";
var is_app_closing = false;
var last_few_err = "";
let RESTART_BACKEND_ON_CLOSE = false;
function start_bridge() {
    console.log("starting bridge");
    let script_path = process.env.PY_SCRIPT || "../../backends/stable_diffusion/diffusionbee_backend.py";
    let absolute_script_path = 'D:/Hard-Disk/Apps/Electron-Project/angular-electron-main/backends/stable_diffusion/diffusionbee_backend.py';
    let bin_path = process.env.BIN_PATH;
    console.log('script_path: ', script_path);
    console.log('bin_path: ', bin_path);
    console.log('fs.existsSync(script_path): ', fs.existsSync(script_path));
    const path2 = require('path');
    console.log('fs.existsSync(script_path): ', fs.existsSync(path2.resolve(__dirname, "../../backends/stable_diffusion/diffusionbee_backend.py")));
    console.log('fs.existsSync(absolute_script_path): ', fs.existsSync(absolute_script_path));
    if (bin_path && (fs.existsSync(script_path))) {
        python = require('child_process').spawn(bin_path, { shell: true });
    }
    else if (fs.existsSync(path2.resolve(__dirname, "../../backends/stable_diffusion/diffusionbee_backend.py"))) {
        python = require('child_process').spawn('python', [absolute_script_path], { shell: true });
    }
    else {
        const path = require('path');
        console.log('Diffusionbee Back: ', path.join(path.dirname(__dirname), 'core', 'diffusionbee_backend'));
        let backend_path = path.join(path.dirname(__dirname), 'core', 'diffusionbee_backend');
        python = require('child_process').spawn(backend_path, { shell: true });
    }
    python.stdin.setEncoding('utf-8');
    python.stdout.on('data', function (data) {
        console.log("Python response: ", data.toString('utf8'));
        debugger;
        if (!data.toString().includes("sdbk ")) {
            if (win && !is_app_closing) {
                console.log('-----bridge to renderer 1-----');
                win.webContents.send('to_renderer', 'adlg ' + data.toString('utf8'));
            }
        }
        if (win) {
            py_buffer += data.toString('utf8');
            let splitted = py_buffer.split("\n");
            if (splitted.length > 1) {
                for (var i = 0; i < splitted.length - 1; i++) {
                    if (splitted[i].length > 0) {
                        if (win && !is_app_closing) {
                            console.log('-----bridge to renderer 2-----');
                            win.webContents.send('to_renderer', 'py2b ' + splitted[i]);
                        }
                    }
                }
            }
            py_buffer = splitted[splitted.length - 1];
        }
        else {
            console.log("window not binded yet, got from py : " + data.toString('utf8'));
        }
    });
    python.stderr.on('data', (data) => {
        debugger;
        console.error(`stderr: ${data}`);
        last_few_err = last_few_err + data.toString();
        last_few_err = last_few_err.slice(-300);
        if (win && !is_app_closing) {
            console.log('-----bridge to renderer 3-----');
            win.webContents.send('to_renderer', 'adlg ' + data.toString('utf8'));
        }
    });
    python.on('close', (code) => {
        // if( code != 0 )
        // {
        // 	dialog.showMessageBox("Backend quit unexpectedly")
        // }
        if (is_app_closing) {
            if (win) {
                electron_1.app.exit(1);
            }
            return;
        }
        debugger;
        if (RESTART_BACKEND_ON_CLOSE) {
            // dialog.showMessageBox( win , { message: "Error in backend : " + last_few_err }); // this is non blocking
            // if(!(last_few_err.includes("leaked semaphore objects to clean up at shutdown"))){
            //     // this leaked semaphore issue just happens sometimes. so for now lets just silently restart
            //     dialog.showMessageBox( { message: "Error in backend : " + last_few_err });
            // }
            electron_1.dialog.showMessageBox({ message: "Error in backend : " + last_few_err });
            return start_bridge();
        }
        else {
            electron_1.dialog.showMessageBox({ message: "Backend quit unexpectedly. " + last_few_err });
            if (win) {
                is_app_closing = true;
                electron_1.app.exit(1);
            }
        }
    });
}
exports.start_bridge = start_bridge;
// ipcMain.on('to_python_sync', (event, arg) => {
electron_1.ipcMain.handle('to_python_sync', (event, arg) => {
    debugger;
    if (python) {
        // event.returnValue = "ok";
        console.log("sending to py from  main " + arg);
        python.stdin.write("b2py " + arg.toString() + "\n");
        python.stdin.setEncoding('utf-8');
        return "ok";
    }
    else {
        console.log("Python not binded yet!");
        // event.returnValue = "not_ok";
        return "not_ok";
    }
});
electron_1.ipcMain.on('to_python_async', (event, arg) => {
    if (python) {
        python.stdin.write("b2py " + arg.toString() + "\n");
    }
});
electron_1.app.on('window-all-closed', () => {
    if (python) {
        is_app_closing = true;
        python.kill();
    }
});
function bind_window_bridge(w) {
    console.log("-----browser object binded in bind_window_bridge");
    win = w;
}
exports.bind_window_bridge = bind_window_bridge;
//# sourceMappingURL=bridge.js.map