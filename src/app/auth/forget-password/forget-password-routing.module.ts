import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ForgetPasswordComponent } from './forget-password.component';
import { NotFoundComponent } from '../../miscellaneous/not-found/not-found.component';

const routes: Routes = [
  {
    path: '',
    component: ForgetPasswordComponent
  },
  {
    path: '**',
    component: NotFoundComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ForgetPasswordRoutingModule { }
