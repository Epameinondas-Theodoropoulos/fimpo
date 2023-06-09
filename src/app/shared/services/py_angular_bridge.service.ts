/* eslint-disable no-underscore-dangle */
/* eslint-disable no-debugger */
import { Injectable } from '@angular/core';
import { ElectronService } from '../../core/services/electron/electron.service';
import { StableDiffusionService } from '../../core/services/electron/StableDiffusion.service';
import { CoreService } from './core.service';
import { Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PyAngularBridgeService {
  // eslint-disable-next-line @typescript-eslint/naming-convention
  // private app_component_object;

  private _toStableDiffusion = new Subject<string>();

  constructor(
    private electronService: ElectronService,
    // private stable_diffusion: StableDiffusionService,
    private coreService: CoreService) {
    // console.log('-----process.env: ', process.env);
    // console.log('-----window: ', window);
    // console.log('-----window.electronAPI: ', window.electronAPI);
    // window.electronAPI.bind_ipc_renderer_on(on_msg_recieve)
  }

  get toStableDiffusion() {
    return this._toStableDiffusion.asObservable();
  }

  // updateState(msg) {

  // }

  onMsgFromPy(msg: string) {
    debugger;
    console.log('----onMsgFromPy----: ', msg);
    if (msg.substring(0, 4) === 'utds') // update the state of
    {
      this.coreService.updateState(msg.substring(5));
    }
    if (msg.substring(0, 4) === 'sdbk') // update the state of
    {
      // if (this.app_component_object) {
      //   // this.app_component_object.stable_diffusion.state_msg(msg.substring(5));
      // }
      // this.stable_diffusion.state_msg(msg.substring(5));
      this._toStableDiffusion.next(msg.substring(5));

    } else if (msg.substring(0, 4) === 'alrt') // just alert
    {
      this.electronService.nativeAlert(msg.substring(5));
    }


  }

  addLog(msg: any) {
    // if (this.app_component_object) {
    // Vue.set(app_component_object.app_state, 'logs', app_component_object.app_state.logs + "\n" + msg);
    // }
    this.coreService.updateLogs('\n' + msg);
  }

  onMsgRecieve(msg: any) { // on new msg from python
    debugger;
    console.log('----onMsgRecieve----: ', msg);
    if (msg.substring(0, 4) === 'py2b') {
      this.onMsgFromPy(msg.substring(5));
    }
    else if (msg.substring(0, 4) === 'adlg') {
      this.addLog(msg.substring(5));
    } else {
      alert('recieved unk message ' + msg.toString());
    }

  }

  // the msg channel which is used for electron to send msges to browser / renderer
  connectMsg(): void {
    console.log('-----connect electron to send messegaes to browser-----');
    debugger;
    this.electronService.ipcRenderer?.on('to_renderer', (e, data) => {
      console.log('------------RENDERER DATA--------------');
      console.log('--> data: ', data);
      console.log('---------------------------------------');
      debugger;
      if (data) {
        this.onMsgRecieve(data);
      }
    });
  }

  sendToPy(msg: any) {
    console.log('=======START PYTHON=======');
    debugger;
    // this.electronService.ipcRenderer.sendSync('to_python_sync', msg);
    this.electronService.ipcRenderer?.invoke('to_python_sync', msg).then(resp => {
      console.log('------> to_python_sync: ', resp);
      debugger;
    });
  }

  sendToPyAsync() {


  }

}
