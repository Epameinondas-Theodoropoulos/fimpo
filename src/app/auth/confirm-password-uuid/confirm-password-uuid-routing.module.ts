import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ConfirmPasswordUuidComponent } from './confirm-password-uuid.component';
import { NotFoundComponent } from '../../miscellaneous/not-found/not-found.component';

const routes: Routes = [
  {
    path: '',
    component: ConfirmPasswordUuidComponent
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
export class ConfirmPasswordUuidRoutingModule { }
