"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.bind_window_native_functions = void 0;
const electron_1 = require("electron");
const electron_2 = require("electron");
const main_1 = require("./main");
var win; //BrowserWindow;
function bind_window_native_functions(w) {
    console.log("browser object binded in bind_window_native_functions");
    debugger;
    win = w;
}
exports.bind_window_native_functions = bind_window_native_functions;
let is_windows = process.platform.startsWith('win');
console.log(require('os').freemem() / (1000000000) + " Is the free memory");
console.log(require('os').totalmem() / (1000000000) + " Is the total memory");
electron_1.ipcMain.on('save_dialog', (event, ...args) => {
    const seed = args[1] ? args[1] : "0";
    const prompt = args[0] ? args[0] : "Untitled";
    let filename = '';
    if (seed === '0') {
        filename = prompt;
    }
    else {
        filename = seed + '-' + prompt;
    }
    let trimmedFilename = filename.substring(0, 254); // filename size limit
    let save_path = electron_1.dialog.showSaveDialogSync({
        title: 'Save Image',
        defaultPath: trimmedFilename,
        filters: [{
                name: 'Image',
                extensions: ['png']
            }]
    });
    event.returnValue = save_path;
});
console.log(require('os').release() + " ohoho");
electron_1.ipcMain.handle('file_dialog', (event, arg) => {
    console.log("file dialog request recieved this argument: " + arg); // prints "ping"
    let properties;
    let options;
    if (arg == "folder") // single folder
     {
        properties = ['openDirectory'];
        options = { properties: properties };
    }
    else if (arg == 'img_file') // single image file
     {
        properties = ['openFile'];
        options = { filters: [{ name: 'Images', extensions: ['jpg', 'jpeg', 'png', 'bmp'] }], properties: properties };
    }
    // else if (arg == 'weights_file') // single image file
    // {
    //   properties = ['openFile']
    //   options = { filters: [{ name: 'Checkpoints', extensions: ['ckpt', 'safetensors'] }], properties: properties };
    // }
    // else if (arg == 'img_files') // multi image files
    // {
    //   properties = ['multiSelections', 'openFile']
    //   options = { filters: [{ name: 'Images', extensions: ['jpg', 'jpeg', 'png', 'bmp'] }], properties: properties };
    // }
    // else if (arg == 'text_files') // multi image files
    // {
    //   properties = ['multiSelections', 'openFile']
    //   options = { filters: [{ name: 'Images', extensions: ['txt'] }], properties: properties };
    // }
    // else if (arg == 'audio_files') // multi image files
    // {
    //   properties = ['multiSelections', 'openFile']
    //   options = { filters: [{ name: 'Images', extensions: ['mp3', 'wav'] }], properties: properties };
    // }
    // else if (arg == 'video_files') // multi image files
    // {
    //   properties = ['multiSelections', 'openFile']
    //   options = { filters: [{ name: 'Images', extensions: ["mp4", "mov", "avi", "flv", "wmv", "mkv"] }], properties: properties };
    // }
    else if (arg == 'any_files') // multi image files
     {
        properties = ['multiSelections', 'openFile'];
        options = { properties: properties };
    }
    else {
        properties = ['openFile'];
        options = { properties: properties };
    }
    // let options = {
    //     See place holder 1 in above image
    //     title : "Custom title bar",
    //     message : "Custom title bar",
    //     buttonLabel : "Custom button",
    //     See place holder 4 in above image
    //     filters :[
    //      {name: 'Images', extensions: ['jpg', 'png', 'gif']},
    //      {name: 'Movies', extensions: ['mkv', 'avi', 'mp4']},
    //      {name: 'Custom File Type', extensions: ['as']},
    //      {name: 'All Files', extensions: ['*']}
    //     ],
    //     properties: properties
    // }
    // //Synchronous
    let filePaths = electron_1.dialog.showOpenDialogSync(options);
    let returnValue;
    console.log('PRE_FILE_PATH: ', filePaths);
    if (filePaths && filePaths.length > 0) {
        // returnValue = filePaths.join(";;;");
        returnValue = filePaths;
        console.log('FILE_PATH: ', returnValue);
    }
    else {
        returnValue = "NULL";
    }
    return returnValue;
});
electron_1.ipcMain.on('open_url', (event, url) => {
    let website_domain = require('../package.json').website;
    url = url.replace("__domain__", website_domain);
    require('electron').shell.openExternal(url);
    event.returnValue = '';
});
electron_1.ipcMain.on('save_file', (event, arg) => {
    let p1 = arg.split("||")[0];
    let p2 = arg.split("||")[1];
    require('fs').copyFileSync(p1, p2);
    event.returnValue = '';
});
electron_1.ipcMain.on('show_dialog_on_quit', (event, msg) => {
    if (win) {
        win.show_dialog_on_quit = true;
        win.dialog_on_msg = msg;
    }
    event.returnValue = 'ok';
});
electron_1.ipcMain.on('dont_show_dialog_on_quit', (event, arg) => {
    if (win)
        win.show_dialog_on_quit = false;
    event.returnValue = 'ok';
});
electron_1.ipcMain.on('get_instance_id', (event, arg) => {
    if (main_1.STORE.has('instance_id')) {
        event.returnValue = main_1.STORE.get('instance_id');
        return;
    }
    let instance_id = (Math.random() + 1).toString(36);
    main_1.STORE.set('instance_id', instance_id);
    event.returnValue = instance_id;
});
electron_1.ipcMain.handle('unfreeze_win', (event, arg) => {
    console.log('--------------unfreeze_win----------------');
    if (win) {
        // win.savable = true;
        main_1.STORE.set('savable', true);
        const primaryDisplay = electron_2.screen.getPrimaryDisplay();
        const { width, height } = primaryDisplay.workAreaSize;
        if (main_1.STORE.has('windowPosState')) {
            let windowState = main_1.STORE.get('windowPosState');
            console.log("stateeee");
            console.log(windowState);
            if (windowState.x > 0.8 * width || windowState.y > 0.8 * height || windowState.x < -0.2 * width || windowState.y < -0.2 * height) {
                win.setSize(1024, 768, false);
            }
            else {
                win.setPosition(windowState.x, windowState.y, false);
                win.setSize(windowState.width, windowState.height, false);
            }
        }
        else {
            win.setSize(1024, 768, false);
        }
        win.setResizable(true);
        win.setMaximizable(true);
    }
    return 'ok';
});
electron_1.ipcMain.handle('freeze_win', (event, arg) => {
    console.log('--------------freeze_win----------------');
    if (win) {
        // win.savable = false;
        main_1.STORE.set('savable', true);
        win.restore();
        win.setSize(1024, 768, false);
        win.setResizable(false);
        win.setMaximizable(false);
        const primaryDisplay = electron_2.screen.getPrimaryDisplay();
        const { width, height } = primaryDisplay.workAreaSize;
        console.log(width + " " + height);
        const widthValue = (width - 1024) / 2;
        const heightValue = (height - 768) / 2;
        win.setPosition(widthValue, heightValue, false);
    }
    return 'ok';
});
electron_1.ipcMain.on('show_about', (event, arg) => {
    if (win) {
        if (is_windows) {
            let about_content = require('../package.json').name + "\n" + "Version " + require('../package.json').version + " (" + require('../package.json').build_number + ")\n" + require('../package.json').description;
            const choice = electron_1.dialog.showMessageBoxSync(win, {
                buttons: ['Okay'],
                title: require('../package.json').name,
                message: about_content
            });
        }
        else {
            electron_2.app.showAboutPanel();
        }
    }
    event.returnValue = 'ok';
});
electron_1.ipcMain.on('native_confirm', (event, arg) => {
    if (win) {
        const choice = electron_1.dialog.showMessageBoxSync(win, {
            type: 'question',
            buttons: ['Yes', 'No'],
            title: require('../package.json').name,
            message: arg
        });
        if (choice === 1) {
            event.returnValue = false;
        }
        else {
            event.returnValue = true;
        }
    }
    else {
        event.returnValue = false;
    }
});
electron_1.ipcMain.on('close_window', (event, arg) => {
    if (win) {
        win.close();
        event.returnValue = true;
    }
    else {
        event.returnValue = false;
    }
});
electron_1.ipcMain.on('native_alert', (event, arg) => {
    console.log('---native_alert ipcMain');
    if (win) {
        const choice = electron_1.dialog.showMessageBoxSync(win, {
            buttons: ['Okay'],
            title: require('../package.json').name,
            message: arg
        });
    }
    event.returnValue = true;
});
electron_1.ipcMain.on('save_b64_image', (event, b64_str, save_to_tmp) => {
    const path = require('path');
    const fs = require('fs');
    let base64Data = b64_str.replace(/^data:image\/png;base64,/, "");
    const homedir = require('os').homedir();
    let save_dir = path.join(homedir, ".diffusionbee");
    if (!fs.existsSync(save_dir)) {
        fs.mkdirSync(save_dir, { recursive: true });
    }
    if (save_to_tmp) {
        save_dir = "/tmp/";
    }
    else {
        save_dir = path.join(save_dir, "inp_images");
    }
    if (!fs.existsSync(save_dir)) {
        fs.mkdirSync(save_dir, { recursive: true });
    }
    let p = require('path').join(save_dir, Math.random().toString() + ".png");
    require("fs").writeFileSync(p, base64Data, 'base64');
    event.returnValue = p;
});
electron_1.ipcMain.on('save_data', (event, arg) => {
    const path = require('path');
    const fs = require('fs');
    const homedir = require('os').homedir();
    let save_dir = path.join(homedir, ".diffusionbee");
    if (!fs.existsSync(save_dir)) {
        fs.mkdirSync(save_dir, { recursive: true });
    }
    let data_path = path.join(homedir, ".diffusionbee", "data.json");
    fs.writeFileSync(data_path, JSON.stringify(arg));
    event.returnValue = true;
});
electron_1.ipcMain.handle('create_individuals_folders', (event, args) => {
    const path = require('path');
    const fs = require('fs');
    const homedir = require('os').homedir();
    console.log('arg: ', args);
    let save_dir = args.mainFolderPath;
    console.log('save_dir: ', save_dir);
    console.log('Number of Folders: ', args.foldersForCreation.length);
    try {
        args.foldersForCreation.forEach((person, i) => {
            const createdDir = save_dir + '/Person' + i;
            // console.log('fs.existsSync(createdDir): ', fs.existsSync(createdDir))
            if (!fs.existsSync(createdDir)) {
                console.log('createdDir: ', createdDir);
                fs.mkdirSync(createdDir, { recursive: true });
                console.log('person.photoPaths: ', person.photoPaths.length);
                person.photoPaths.forEach((path) => {
                    // console.log('Image Path: ', path);
                    const fileName = getFileNameFromPath(path);
                    console.log('FileName: ', fileName);
                    fs.copyFile(path, `${createdDir}/${fileName}`, (err) => {
                        if (err) {
                            electron_1.dialog.showMessageBox({ message: "Error in the folder making process." });
                            if (win) {
                                electron_2.app.exit(1);
                            }
                            return false;
                        }
                        console.log('Photo copied successfully!');
                    });
                });
            }
        });
    }
    catch (_a) {
        electron_1.dialog.showMessageBox({ message: "Error in the folder making process." });
        if (win) {
            electron_2.app.exit(1);
        }
        return false;
    }
    return true;
});
function getFileNameFromPath(path) {
    const lastIndex = path.lastIndexOf('\\');
    if (lastIndex !== -1) {
        return path.substring(lastIndex + 1);
    }
    return path;
}
electron_1.ipcMain.handle('create_one_person_folder', (event, args) => {
    const path = require('path');
    const fs = require('fs');
    const homedir = require('os').homedir();
    console.log('arg: ', args);
    let save_dir = args.mainFolderPath;
    console.log('save_dir: ', save_dir);
    for (let i = 0; i < args.numberOfFolders; i++) {
        const createdDir = save_dir + '/cratedDir' + i;
        console.log('fs.existsSync(createdDir): ', fs.existsSync(createdDir));
        if (!fs.existsSync(createdDir)) {
            console.log('createdDir: ', createdDir);
            fs.mkdirSync(createdDir, { recursive: true });
        }
    }
    return true;
});
electron_1.ipcMain.handle('load_data', (event, arg) => {
    const path = require('path');
    const fs = require('fs');
    const homedir = require('os').homedir();
    let data_path = path.join(homedir, ".diffusionbee", "data.json");
    console.log('----load_data - data_path: ', data_path);
    debugger;
    if (fs.existsSync(data_path)) {
        let json_str = fs.readFileSync(data_path);
        try {
            // event.returnValue = JSON.parse(json_str);
            return JSON.parse(json_str);
        }
        catch (error) {
            // event.returnValue = {};
            return {};
        }
    }
    else {
        // event.returnValue = {};
        return {};
    }
});
electron_1.ipcMain.on('delete_file', (event, fpath) => {
    const fs = require('fs');
    try {
        fs.unlinkSync(fpath);
        console.log("deleted");
        event.returnValue = true;
    }
    catch (_a) {
        console.log("err in deleting");
        event.returnValue = false;
    }
});
function run_realesrgan(input_path, cb) {
    console.log('-----run_realesrgan-----');
    const path = require('path');
    let out_path = "/tmp/" + Math.random() + ".png";
    const fs = require('fs');
    let bin_path = process.env.REALESRGAN_BIN || path.join(path.dirname(__dirname), 'core', 'realesrgan_ncnn_macos');
    let weights_path = bin_path.replaceAll("realesrgan_ncnn_macos", "models") + "/";
    let proc = require('child_process').spawn(bin_path, ['-m', weights_path, '-i', input_path, '-o', out_path], { shell: true });
    console.log([bin_path, '-m', weights_path, '-i', input_path, '-o', out_path]);
    proc.stderr.on('data', (data) => {
        console.error(`sr stderr: ${data}`);
    });
    proc.stdout.on('data', (data) => {
        console.error(`sr stderr: ${data}`);
    });
    proc.on('close', (code) => {
        if (fs.existsSync(out_path)) {
            cb(out_path);
        }
        else {
            cb('');
        }
    });
}
function add_custom_pytorch_models(pytorch_model_path, model_name, cb) {
    const path = require('path');
    const fs = require('fs');
    const homedir = require('os').homedir();
    let models_path = path.join(homedir, ".diffusionbee", "custom_models");
    if (!fs.existsSync(models_path)) {
        fs.mkdirSync(models_path, { recursive: true });
    }
    let script_path = process.env.PY_SCRIPT || "../backends/stable_diffusion/diffusionbee_backend.py";
    let out_path = path.join(homedir, ".diffusionbee", "custom_models", model_name + ".tdict");
    let proc;
    if (fs.existsSync(script_path)) {
        proc = require('child_process').spawn("python3", [script_path, "convert_model", pytorch_model_path, out_path], { shell: true });
    }
    else {
        let bin_path = path.join(path.dirname(__dirname), 'core', 'diffusionbee_backend');
        proc = require('child_process').spawn(bin_path, ["convert_model", pytorch_model_path, out_path], { shell: true });
    }
    console.log('-----add_custom_pytorch_models-----');
    let errors = "";
    proc.stderr.on('data', (data) => {
        console.error(`sr stderr: ${data}`);
        errors += data;
    });
    proc.stdout.on('data', (data) => {
        console.error(`sr sdtout: ${data}`);
    });
    proc.on('close', (code) => {
        if (code != 0) {
            cb({ success: false, error: errors });
            try {
                fs.unlinkSync(out_path);
            }
            catch (_a) { }
        }
        else {
            cb({ success: true, model_path: out_path });
        }
    });
}
electron_1.ipcMain.handle('add_custom_pytorch_models', (event, pytorch_model_path, model_name) => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield new Promise(resolve => add_custom_pytorch_models(pytorch_model_path, model_name, resolve));
    return result;
}));
electron_1.ipcMain.handle('run_realesrgan', (event, arg) => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield new Promise(resolve => run_realesrgan(arg, resolve));
    return result;
}));
// ipcRenderer.invoke('run_realesrgan', '/Users/divamgupta/Downloads/333.png' ).then((result) => {
//     alert(result)
//   })
electron_1.ipcMain.on('list_custom_models', (event, arg) => {
    const path = require('path');
    const fs = require('fs');
    const homedir = require('os').homedir();
    let models_path = path.join(homedir, ".diffusionbee", "custom_models");
    if (!fs.existsSync(models_path)) {
        fs.mkdirSync(models_path, { recursive: true });
    }
    event.returnValue = fs.readdirSync(models_path, { withFileTypes: true }).filter((item) => !item.isDirectory()).map((item) => item.name).filter((item) => item.endsWith('.tdict'));
});
electron_1.ipcMain.handle('set_authUserData', (event, authUserData) => {
    main_1.STORE.set('authUserData', authUserData);
    return 'success';
});
electron_1.ipcMain.handle('get_authUserData', (event, arg) => {
    const authUserData = main_1.STORE.get('authUserData');
    if (authUserData) {
        return authUserData;
    }
    else {
        return null;
    }
});
electron_1.ipcMain.on('remove_authUserData', (event, arg) => {
    main_1.STORE.remove('authUserData');
});
console.log("native functions imported");
//# sourceMappingURL=native_functions.js.map