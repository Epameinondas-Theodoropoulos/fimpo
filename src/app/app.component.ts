/* eslint-disable no-debugger */
import { Component, OnInit } from '@angular/core';
import { ElectronService } from './core/services';
import { TranslateService } from '@ngx-translate/core';
import { APP_CONFIG } from '../environments/environment';
import { StorageService } from './shared/services/storage.service';
import { SpinnerLoaderService } from './shared/services/spinner-loader.service';
import { AuthService } from './auth/auth.service';
import { Router } from '@angular/router';
import { SharedDataService } from './shared/services/shared-data.service';
import { PyAngularBridgeService } from './shared/services/py_angular_bridge.service';
import { BehaviorSubject } from 'rxjs';
import { MessageService } from 'primeng/api';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit {
  private previousAuthState = false;

  startScreen = new BehaviorSubject(true);
  private isScreenFrozen = true;

  constructor(
    private electronService: ElectronService,
    private pyAngularBridgeService: PyAngularBridgeService,
    private translate: TranslateService,
    private storage: StorageService,
    private spinnerLoaderService: SpinnerLoaderService,
    private authService: AuthService,
    private router: Router,
    private sharedService: SharedDataService,
    private messageService: MessageService
  ) {
    this.translate.setDefaultLang('en');
    console.log('APP_CONFIG', APP_CONFIG);

    if (electronService.isElectron) {
      console.log(process.env);
      console.log('Run in electron');
      console.log('Electron ipcRenderer', this.electronService.ipcRenderer);
      console.log('NodeJS childProcess', this.electronService.childProcess);
      this.initActions();
    } else {
      console.log('Run in browser');
    }
  }

  ngOnInit(): void {
    this.spinnerLoaderService.setLoading(true);
    this.sharedService.checkNetworkStatus();
    this.sharedService.networkStatusObs.subscribe(status => {
      debugger;
      if (!status) {
        this.messageService.add({
          key: 'app-message',
          severity: 'error',
          summary: 'No Internet Connection!',
          detail: 'The usage of the app requires an available internet connection',
          closable: true
        });
      }
    });
    this.authService.userIsAuthneticated.subscribe(isAuth => {
      // console.log('Authentication App Component')
      // console.log('isAuth: ', isAuth);
      // console.log('previousAuthState: ', this.previousAuthState);

      if (!isAuth && this.previousAuthState !== isAuth) {

        //opote einai false dhladh dne yparxei user tha kanei navigate. mpainei sto logout

        this.router.navigateByUrl('auth');
      }

      if (isAuth) {
        this.sharedService.fetchSharedData();
      }
      this.previousAuthState = isAuth;
    });
  }

  initActions(): void {
    console.log('--------------------------');
    console.log('initActions');
    console.log('--------------------------');
    this.pyAngularBridgeService.connectMsg();
    debugger;
    this.pyAngularBridgeService.sendToPy('strt');

    setTimeout(() => {
      this.startScreen.next(false);
      this.spinnerLoaderService.setLoading(false);
    }, 10000);

    debugger;
    console.log('----invoke load_data----');
    if (this.electronService.ipcRenderer) {
      this.electronService.ipcRenderer.invoke('load_data').then(data => {
        debugger;
        console.log('I got this reply from load_data: ', data);
        if (!data?.history) {
          data.history = {};
        }
        if (!data?.settings) {
          data.settings = {};
        }
        if (data?.settings?.notification_sound === undefined) {
          data.settings.notification_sound = true;
        }
        if (!data?.custom_models) {
          data.custom_models = {};
        }
        this.storage.set('load_data', data);

      });
    }

    this.startScreen.subscribe(startScreenValue => {
      console.log('-------------is_start_screen -> new_value: ', startScreenValue);
      if (this.electronService.ipcRenderer) {
        if (startScreenValue === false) {
          console.log('-------------isScreenFrozen 1-> : ', this.isScreenFrozen);
          if (this.isScreenFrozen) {
            this.electronService.ipcRenderer.invoke('unfreeze_win').then(resp => {
              this.isScreenFrozen = false;
            });
          }

        }
        else {
          console.log('-------------isScreenFrozen 2-> : ', this.isScreenFrozen);
          if (!this.isScreenFrozen) {
            this.electronService.ipcRenderer.invoke('freeze_win').then(resp => {
              this.isScreenFrozen = true;
            });
          }
        }
      }
    });

  }
}
