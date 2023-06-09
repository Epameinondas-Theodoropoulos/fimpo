/* eslint-disable @typescript-eslint/member-ordering */
/* eslint-disable no-underscore-dangle */
/* eslint-disable @typescript-eslint/naming-convention */
import { Injectable } from '@angular/core';
import { log } from 'console';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CoreService {

  private i_app_state = new BehaviorSubject({
    is_start_screen: true, // if the start screen is showing or not
    app_object: this,
    should_show_dialog_on_quit: false,  // should ask "do you wanna quit" on closing
    show_dialog_on_quit_msg: '',  // the message to show while quiting
    show_splash_screen: true, // is showing the loading splash screen
    logs: '',
    global_loader_modal_msg: '',
    app_data: { history: {} },
    final_key: {}
  });

  get app_state() {
    return this.i_app_state.asObservable();
  }

  constructor() { }

  updateState(msg: string): void {
    let keys = msg.split('___U_P_D_A_T_E___')[0];
    keys = keys.split('.').join('');
    const value = msg.split('___U_P_D_A_T_E___')[1];


    let objectToUpdate: any = this.i_app_state.getValue();

    for (let i = 0; i < keys.length - 1; i++) {
      objectToUpdate = objectToUpdate[keys[i]];
    }


    const final_key = keys[keys.length - 1];
    objectToUpdate[final_key] = JSON.parse(value);
    this.i_app_state.next(objectToUpdate);
  }

  updateLogs(newLogs: string): void {
    console.log('===========UPDATE LOGS===========');
    console.log('===========' + newLogs + '===========');
    const objectToUupdate = this.i_app_state.getValue();
    objectToUupdate.logs = objectToUupdate.logs + newLogs;
    this.i_app_state.next(objectToUupdate);
  }
}
