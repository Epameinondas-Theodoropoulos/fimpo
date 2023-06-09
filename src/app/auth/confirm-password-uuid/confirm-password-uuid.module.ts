import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { ConfirmPasswordUuidRoutingModule } from './confirm-password-uuid-routing.module';

import { ConfirmPasswordUuidComponent } from './confirm-password-uuid.component';
import { NgOtpInputModule } from 'ng-otp-input';
import { ForgetPasswordService } from '../forget-password/forget-password.service';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    ConfirmPasswordUuidRoutingModule,
    NgOtpInputModule
  ],
  declarations: [ConfirmPasswordUuidComponent],
  providers: [ForgetPasswordService]
})
export class ConfirmPasswordUuidModule { }
