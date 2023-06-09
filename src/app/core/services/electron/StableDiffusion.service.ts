/* eslint-disable no-debugger */
/* eslint-disable @typescript-eslint/naming-convention */
import { Injectable } from '@angular/core';
import { ElectronService } from './electron.service';
import { PyAngularBridgeService } from '../../../shared/services/py_angular_bridge.service';
import * as moment from 'moment';
import { StorageService } from '../../../shared/services/storage.service';
import { Utils } from '../../../shared/Utils';
import { SpinnerLoaderService } from '../../../shared/services/spinner-loader.service';

@Injectable({
  providedIn: 'root'
})
export class StableDiffusionService {
  is_backend_loaded = false;
  is_model_downloading = false;
  is_input_avail = false;
  model_loading_msg = '';
  model_loading_title = '';
  loading_percentage = -1;
  generation_state_msg = '';
  remaining_times = '';
  attached_cbs: any = undefined;
  model_version = '';
  nb_its = 0;
  iter_times: number[] = [];
  generation_loop: any = undefined;
  notification_sound = new Audio(require('../../../../assets/notification.mp3'));
  generated_by = '';
  last_iter_t = 0;

  constructor(
    private pyAngularBridgeService: PyAngularBridgeService,
    private storage: StorageService,
    private electronService: ElectronService,
    private spinnerLoaderService: SpinnerLoaderService
  ) { }


  remove_non_ascii(str: string | null) {
    if ((str === null) || (str === '')) { return false; }
    else { str = str.toString(); }
    return str.replace(/[^\x20-\x7E]/g, '');
  }

  state_msg(msg: string) {
    debugger;
    const msg_code = msg.substring(0, 4);
    if (msg_code === 'starting backend') {
      // this.spinnerLoaderService.setLoading(false);
    }
    if (msg_code === 'mdld') {
      debugger;
      this.is_backend_loaded = true;
    }
    if (msg_code === 'mldn') {
      this.is_model_downloading = false;
    }
    if (msg_code === 'inrd') {
      this.is_input_avail = true;
      this.attached_cbs = undefined;
    }
    if (msg_code === 'inwk') {
      this.is_input_avail = false;
    }

    if (msg_code === 'nwim') {
      // if (this.$parent.app_state.app_data.settings.notification_sound === true) {
      //   this.notification_sound.play();
      // }
      debugger;
      this.storage.get('load_data').then(load_data => {
        if (load_data.notification_sound === true) {
          this.notification_sound.play();
        }
      });
      const impath = msg.substring(5).trim();
      if (this.attached_cbs) {
        if (this.attached_cbs.on_img) {
          this.attached_cbs.on_img(impath);
        }
      }
    }

    if (msg_code === 'mdvr') {
      this.model_version = msg.substring(5).trim();
    }

    if (msg_code === 'mlpr') {
      const p = Number(msg.substring(5).trim());
      this.loading_percentage = p;
    }
    if (msg_code === 'mlms') {
      const p = (msg.substring(5).trim());
      this.model_loading_msg = p;
    }
    if (msg_code === 'gnms') {
      const p = (msg.substring(5).trim());
      this.generation_state_msg = p;
    }

    if (msg_code === 'mltl') {
      const p = (msg.substring(5).trim());

      if (p.includes('Downloading')) {
        this.is_model_downloading = true;
      }

      this.model_loading_title = p;
    }


    if (msg_code === 'errr') {
      this.is_model_downloading = false;
      const error = msg.substring(5).trim();
      if (this.attached_cbs) {
        if (this.attached_cbs.on_err) {
          this.attached_cbs.on_err(error);
        }

      }

    }

    if (msg_code === 'dnpr') {
      this.is_model_downloading = false;
      const p = Number(msg.substring(5).trim());
      const iterTime = Date.now() - this.last_iter_t;
      this.last_iter_t = Date.now();
      if (this.attached_cbs) {
        if (this.attached_cbs.on_progress) {
          if (p >= 0) {
            this.generation_state_msg = iterTime / 1000 + ' s/it';
            this.iter_times.push(iterTime);
            const median = this.iter_times.sort((a, b) => a - b)[Math.floor(this.iter_times.length / 2)];
            const time_remaining = moment.duration(median * ((100 - p) * this.nb_its / 100));

            this.remaining_times = Utils.computeTimeRemaining(time_remaining);
            clearInterval(this.generation_loop);
            this.generation_loop = setInterval(() => {
              if (this.attached_cbs === undefined) {
                return clearInterval(this.generation_loop);
              }
              time_remaining.subtract(1, 'seconds');
              this.remaining_times = Utils.computeTimeRemaining(time_remaining);
            }, 1000);

          }
          this.attached_cbs.on_progress(p, iterTime);
        }

      }

    }
  }

  interupt() {
    debugger;
    this.pyAngularBridgeService.sendToPy('t2im __stop__');
    this.attached_cbs = undefined;
  }

  is_ready() {
    if (this.is_model_downloading) {
      return false;
    }
    return this.is_backend_loaded;
  }


}
