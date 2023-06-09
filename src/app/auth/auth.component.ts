import { AfterViewInit, Component, ElementRef, Input, OnInit, Renderer2, ViewChild } from '@angular/core';
import { AuthService, AuthResponseData } from './auth.service';
import { ActivatedRoute, NavigationExtras, Router } from '@angular/router';
import {
  trigger,
  state,
  style,
  transition,
  animate,
  keyframes,
  group
} from '@angular/animations';
import { UntypedFormBuilder, FormGroup, NgForm, Validators } from '@angular/forms';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { StorageService } from '../shared/services/storage.service';
import { Location } from '@angular/common';
import { MenuItem } from 'primeng/api';
import { SpinnerLoaderService } from '../shared/services/spinner-loader.service';
import { environment } from '../../environments/environment';

@Component({
  selector: 'app-auth',
  templateUrl: './auth.component.html',
  styleUrls: ['./auth.component.scss'],
})
export class AuthComponent implements OnInit {
  isLoading = false;
  isLogin = true;
  items: MenuItem[] = [];

  constructor(
    private authService: AuthService,
    private router: Router,
    private storage: StorageService,
    private renderer: Renderer2,
    private fb: UntypedFormBuilder,
    private activatedRoute: ActivatedRoute,
    public location: Location,
    private spinnerLoaderService: SpinnerLoaderService
  ) {
    // super(auth, location);
  }

  ngOnInit(): void {
    if (!environment.production) {
      this.spinnerLoaderService.setLoading(false);
    }

    this.items = [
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

}
