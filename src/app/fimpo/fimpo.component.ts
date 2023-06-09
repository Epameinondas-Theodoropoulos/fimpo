import { Component, OnDestroy, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { MenuItem } from 'primeng/api';
import { Subscription, throwError } from 'rxjs';
import { AuthService } from '../auth/auth.service';
import { ErrorHandlingService } from '../error-handling/error-handling.service';
import { StableDiffusionService } from '../core/services/electron/StableDiffusion.service';
import { PyAngularBridgeService } from '../shared/services/py_angular_bridge.service';
import { SpinnerLoaderService } from '../shared/services/spinner-loader.service';

@Component({
  selector: 'app-fimpo',
  templateUrl: './fimpo.component.html',
  styleUrls: ['./fimpo.component.scss']
})
export class FimpoComponent implements OnInit, OnDestroy {

  loading = false;
  blockLoading = true;
  userName!: string;
  items: MenuItem[] = [];
  subs: Subscription[] = [];


  constructor(
    private router: Router,
    private authService: AuthService,
    private errorHandlingService: ErrorHandlingService,
    private stableDiffusion: StableDiffusionService,
    private pyAngularBridgeService: PyAngularBridgeService,
    private spinnerLoaderService: SpinnerLoaderService
  ) { }

  ngOnInit(): void {
    console.log('HomeComponent INIT');
    this.pyAngularBridgeService.toStableDiffusion.subscribe(msg => {
      debugger;
      console.log('-----ON THE ROAD TO STABLE DIFFUSION: ', msg);
      if (msg) {
        this.stableDiffusion.state_msg(msg);
      }
    });

    // this.subs.push(this.authService.fetchUserData().subscribe(userData => {
    //   if (!userData) {
    //     throwError(() => new Error('Problem with the user indentification'))
    //   }
    //   this.userName = userData.firstName + ' ' + userData.lastName;

    //   this.items = [
    //     {
    //       label: 'Home',
    //       command: () => {
    //         this.router.navigateByUrl('/landing-page');
    //       }
    //     },
    //     {
    //       label: 'Company',
    //       // icon: 'pi pi-fw pi-pencil',
    //       items: [
    //         { label: 'About' },
    //         { label: 'Careers' },
    //         { label: 'Investment' },
    //       ]
    //     },
    //   ];
    //   const item = this.items.find(it => it.label === 'Week\'s Energy Plants');
    //   debugger;
    //   if (!item) {
    //     this.items.push(
    //       {
    //         label: 'Week\'s Energy Plants',
    //         command: () => {
    //           this.router.navigateByUrl('/fimpo/energy-plants');
    //         }
    //       })
    //   }
    //   debugger;
    // }, error => {
    //   this.errorHandlingService.showHttpResponseError(error);
    // }));

    this.items = [
      {
        label: 'Home',
        command: () => {
          this.router.navigateByUrl('/fimpo/home');
        }
      },
      {
        label: 'Company',
        command: () => {
          // this.router.navigateByUrl('/landing-page');
        }
      },
      {
        label: 'About',
        // icon: 'pi pi-fw pi-pencil',
      },
      {
        label: 'Careers',
        command: () => {
          // this.router.navigateByUrl('/landing-page');
        }
      },
      {
        label: 'Investment',
        command: () => {
          // this.router.navigateByUrl('/landing-page');
        }
      },
    ];
  }

  ngOnDestroy(): void {
    this.subs.forEach(s => s?.unsubscribe());
  }

}
