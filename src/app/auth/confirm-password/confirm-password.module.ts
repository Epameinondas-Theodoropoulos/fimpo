import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ConfirmPasswordRoutingModule } from './confirm-password-routing.module';
import { ConfirmPasswordComponent } from './confirm-password.component';
import { ForgetPasswordService } from '../forget-password/forget-password.service';
import { SharedModule } from '../../shared/shared.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    ConfirmPasswordRoutingModule,
    ReactiveFormsModule,
    SharedModule
  ],
  declarations: [ConfirmPasswordComponent],
  providers: [ForgetPasswordService]
})
export class ConfirmPasswordModule { }
