import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { ForgetPasswordRoutingModule } from './forget-password-routing.module';

import { ForgetPasswordComponent } from './forget-password.component';
import { ForgetPasswordService } from './forget-password.service';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    ForgetPasswordRoutingModule,
    ReactiveFormsModule
  ],
  declarations: [ForgetPasswordComponent],
  providers: [ForgetPasswordService]
})
export class ForgetPasswordModule {}
