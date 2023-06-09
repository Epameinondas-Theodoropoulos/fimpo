import { Component, OnDestroy, OnInit, Renderer2, } from '@angular/core';
import { FormControl, FormGroup, UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { Observable, Subscription } from 'rxjs';
import { StorageService } from '../../shared/services/storage.service';
import { AuthResponseData, AuthService } from '../auth.service';
import { ErrorHandlingService } from '../../error-handling/error-handling.service';
import { ErrorCodesEnum } from '../../shared/enums/enums.model';
import { environment } from '../../../environments/environment';
import { SpinnerLoaderService } from '../../shared/services/spinner-loader.service';

@Component({
  selector: 'app-ngx-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent implements OnInit, OnDestroy {

  isLoading = false;
  credentials!: FormGroup<{
    email: FormControl<string>;
    password: FormControl<string>;
  }>;

  subs: Subscription[] = [];

  get email(): FormControl {
    return this.credentials?.get('email') as FormControl;
  }

  get password(): FormControl {
    return this.credentials?.get('password') as FormControl;;
  }

  constructor(
    private authService: AuthService,
    private router: Router,
    private storage: StorageService,
    private renderer: Renderer2,
    private fb: UntypedFormBuilder,
    private activatedRoute: ActivatedRoute,
    private errorHandlingService: ErrorHandlingService,
  ) { }

  ngOnInit(): void {

    this.credentials = this.fb.group({
      email: [null, [Validators.required, Validators.email]],
      password: [null, [Validators.required, Validators.pattern('[a-zA-Z0-9]{4}(?:-[a-zA-Z0-9]{4}){3}')]],
    });

    if (!environment.production) {
      this.email.patchValue('nondas90@gmail.com');
      // this.password.patchValue('ASas!@12');
      this.password.patchValue('IEJ9-9IAS-7HS2-MVJ2');
    }

    // this.subs.push(this.authService.rememberMe.subscribe((rememberMe: boolean | null) => {
    //   this.credentials?.get('rememberMe')?.patchValue(!!rememberMe);
    // }));
  }

  formatPassword() {
    let password = this.password?.value;
    password = password.replace(/[^a-zA-Z0-9]/g, '');

    if (password.length > 16) {
      password = password.substr(0, 16);
    }

    password = password.replace(/(.{4})/g, '$1-');
    password = password.replace(/-$/, '');

    this.password.patchValue(password);
    console.log('Password value: ', password);
  }

  onSubmit(): void {
    if (!this.credentials.valid) {
      return;
    }

    this.authenticate();
  }

  authenticate(): void {
    this.isLoading = true;

    // const rememberMe = !!this.credentials.value.rememberMe;
    const email: string | undefined = this.credentials.value.email;
    const password: string | undefined = this.credentials.value.password;
    let credentials: { email: string; password: string };

    if (email && password) {
      credentials = {
        email,
        password,
        // rememberMe
      };

      this.subs.push(this.authService.login(credentials).subscribe({
        next: (resData) => {
          this.isLoading = false;
          this.credentials.reset();
          this.router.navigate(['/fimpo/home']);

          // if (resData.type === UserEnum.ADMIN_USER) {
          //   this.router.navigate(['/', 'reserve', 'admin']);
          // } else if (resData.type === UserEnum.SIMPLE_USER) {
          //   this.router.navigate(['/fimpo']);
          // }

        },
        error: (errRes) => {
          let message = errRes?.message;
          if (errRes?.error) {
            const code = errRes.error.code;
            message = 'Could not sign you up, please try again.';
            if (code === 'EMAIL_EXISTS') {
              message = 'This email address already exists!';
            }
            else if (code === 'EMAIL_NOT_FOUND') {
              message = 'E-mail address could not be found.';
            }
            else if (code === 'INVALID_PASSWORD') {
              message = 'This password is not correct';
            }
            else if (code === ErrorCodesEnum.USR_01) {
              message = 'Wrong Credentials';
            } else if (code === ErrorCodesEnum.NO_CONNECTION_ESTABILISHED) {
              message = 'Πρόβλημα στην σύνδεση';
            }
          }
          this.isLoading = false;
          this.errorHandlingService.showErrorMessage('Πρόβλημα σύνδεσης', message);
        }
      }));
    }
  }

  ngOnDestroy(): void {
    this.subs.forEach(s => s?.unsubscribe());
  }

}
