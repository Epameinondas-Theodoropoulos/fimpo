import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ConfirmPasswordComponent } from './confirm-password.component';
import { NotFoundComponent } from '../../miscellaneous/not-found/not-found.component';

const routes: Routes = [
  {
    path: '',
    component: ConfirmPasswordComponent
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
export class ConfirmPasswordRoutingModule { }
