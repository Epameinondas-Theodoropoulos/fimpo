import { Component, OnDestroy, OnInit } from '@angular/core';
import { UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { ForgetPasswordService } from '../forget-password/forget-password.service';
import { ErrorHandlingService } from '../../error-handling/error-handling.service';

@Component({
  selector: 'app-confirm-password',
  templateUrl: './confirm-password.component.html',
  styleUrls: ['./confirm-password.component.scss'],
})
export class ConfirmPasswordComponent implements OnInit, OnDestroy {

  passwordsForm!: UntypedFormGroup;
  subs: Subscription[] = [];

  get newPassword() {
    return this.passwordsForm.get('newPassword');
  }

  get confirmNewPassword() {
    return this.passwordsForm.get('confirmNewPassword');
  }

  constructor(
    private fb: UntypedFormBuilder,
    private forgetPasswordService: ForgetPasswordService,
    private router: Router,
    private errorHandlingService: ErrorHandlingService
  ) { }

  ngOnInit(): void {
    this.passwordsForm = this.fb.group({
      newPassword: ['aaaaaaaaaaa', [Validators.required, Validators.minLength(8)]],
      confirmNewPassword: ['Aa1!45Fda', [Validators.required, Validators.minLength(8)]]
    });

    this.newPassword?.valueChanges.subscribe(newPass => {
      if (this.checkPassword(newPass)) {
        this.newPassword?.setErrors(
          this.newPassword.errors
        );
      } else {
        this.newPassword?.setErrors({
          ...this.newPassword.errors,
          variations: true
        });
      }
      console.log(this.newPassword?.errors);
    });

    this.confirmNewPassword?.valueChanges.subscribe(confirmNewPass => {

      if (confirmNewPass !== this.newPassword?.value) {
        this.confirmNewPassword?.setErrors({
          ...this.confirmNewPassword.errors,
          notSame: true
        });
      } else {
        this.confirmNewPassword?.setErrors(
          this.confirmNewPassword.errors
        );
        console.log(this.confirmNewPassword?.errors);
      }
    });
  }

  private checkPassword(pass: any): boolean {
    const digits = /\d/.test(pass);
    const lower = /[a-z]/.test(pass);
    const upper = /[A-Z]/.test(pass);
    const special = /[!@#$%^&*(),.?":{}|<>]/.test(pass);
    return digits && lower && upper && special;
  }

  onSubmit(): void {
    if (!this.passwordsForm.valid) {
      return;
    }

    this.subs.push(this.forgetPasswordService.confirmPassword(this.confirmNewPassword?.value).subscribe(resp => {
      if (resp) {
        this.forgetPasswordService.passwordChangeToast(!!resp);
        this.router.navigateByUrl('/auth');
      }
    }, error => {
      this.errorHandlingService.showHttpResponseError(error);
    }));
  }

  ngOnDestroy(): void {
    this.subs.forEach(s => s?.unsubscribe());
  }

}
