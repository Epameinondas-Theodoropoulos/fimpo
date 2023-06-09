import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { FimpoRoutingModule } from './fimpo-routing.module';

import { FimpoComponent } from './fimpo.component';
import { SharedModule } from '../shared/shared.module';
import { HomeComponent } from './home/home.component';
import { PrimeNgAllModule } from '../shared/primeng-all.module';
import { SharedModule as PrimNGSharedModule } from 'primeng/api';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MiscellaneousModule } from '../miscellaneous/miscellaneous.module';
import { FirstStepComponent } from './home/first-step/first-step.component';
import { SecondStepComponent } from './home/second-step/second-step.component';


@NgModule({
  declarations: [FimpoComponent, HomeComponent, FirstStepComponent, SecondStepComponent],
  imports: [
    CommonModule,
    SharedModule,
    FimpoRoutingModule,
    PrimNGSharedModule,
    PrimeNgAllModule,
    MiscellaneousModule
  ]
})
export class FimpoModule { }
