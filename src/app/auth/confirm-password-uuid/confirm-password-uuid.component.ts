import { Component, OnDestroy, OnInit } from '@angular/core';
import { AuthService } from '../auth.service';
import { ForgetPasswordService } from '../forget-password/forget-password.service';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { ServerRespEnum } from '../../shared/enums/enums.model';
import { ErrorHandlingService } from '../../error-handling/error-handling.service';

@Component({
  selector: 'app-confirm-password-uuid',
  templateUrl: './confirm-password-uuid.component.html',
  styleUrls: ['./confirm-password-uuid.component.scss'],
})
export class ConfirmPasswordUuidComponent implements OnInit, OnDestroy {

  loading!: boolean;
  optInput!: string;
  isFiveDigits = false;
  email!: string;
  subs: Subscription[] = [];

  constructor(
    private forgetPasswordService: ForgetPasswordService,
    private authService: AuthService,
    private route: ActivatedRoute,
    private router: Router,
    private errorHandlingService: ErrorHandlingService
  ) { }

  ngOnInit(): void {
    this.subs.push(this.route.queryParams.subscribe(queryParamsEmail => {
      this.email = queryParamsEmail.email as string;
    }));
  }

  onOtpChange(event: any): void {
    this.optInput = event;
    this.isFiveDigits = this.optInput.length === 5;
  }

  sendAgain(): void {
    this.subs.push(this.forgetPasswordService.forgetPasswordSendUuidToEmail(this.email).subscribe(resp => {
      if (resp) {
      }
    }, error => {
      this.errorHandlingService.showHttpResponseError(error);
    }));
  }

  continue(): void {
    this.subs.push(this.forgetPasswordService.confirmationSendUuidFromEmail(this.optInput).subscribe(resp => {
      if (resp) {
        this.router.navigateByUrl('/auth/confirm-password');
      }
    }, error => {
      this.errorHandlingService.showHttpResponseError(error);
    }));
  }

  back(): void {
    this.router.navigateByUrl('/auth/forget-password');
  }

  ngOnDestroy(): void {
    this.subs.forEach(s => s?.unsubscribe());
  }

}
