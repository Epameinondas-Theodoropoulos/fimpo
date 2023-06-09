import { Component, OnDestroy, OnInit } from '@angular/core';
import { ForgetPasswordService } from './forget-password.service';
import { UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';
import { Subscription } from 'rxjs';
import { Router } from '@angular/router';
import { ErrorHandlingService } from '../../error-handling/error-handling.service';

@Component({
  selector: 'app-forget-password',
  templateUrl: './forget-password.component.html',
  styleUrls: ['./forget-password.component.scss'],
})
export class ForgetPasswordComponent implements OnInit, OnDestroy {

  emailForm!: UntypedFormGroup;
  subs: Subscription[] = [];

  constructor(
    private forgetPasswordService: ForgetPasswordService,
    private fb: UntypedFormBuilder,
    private router: Router,
    private errorHandlingService: ErrorHandlingService
  ) { }

  ngOnInit(): void {
    this.emailForm = this.fb.group({
      email: [null, [Validators.required, Validators.email]]
    });
  }


  continue(): void {
    this.subs.push(this.forgetPasswordService.forgetPasswordSendUuidToEmail(this.email?.value).subscribe(resp => {
      if (resp) {
        this.router.navigateByUrl('/auth/confirm-password-uuid');
      }
    }, error => {
      this.errorHandlingService.showHttpResponseError(error);
    }));

  }

  get email() {
    return this.emailForm.get('email');
  }

  back(): void {
    this.router.navigateByUrl('/auth');
  }

  ngOnDestroy(): void {
    this.subs.forEach(s => s?.unsubscribe());
  }

}
