import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { AuthComponent } from './auth.component';
import { SharedModule } from '../shared/shared.module';
import { LoginComponent } from './login/login.component';
import { MessageService, SharedModule as PrimNGSharedModule } from 'primeng/api';
import { PrimeNgAllModule } from '../shared/primeng-all.module';
import { LoginGuard } from '../shared/guards/login-guard.guard';
import { NotFoundComponent } from '../miscellaneous/not-found/not-found.component';
import { MiscellaneousModule } from '../miscellaneous/miscellaneous.module';

const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  {
    path: '',
    component: AuthComponent,
    children: [
      {
        path: 'login',
        component: LoginComponent,
        canActivate: [LoginGuard]
      },
      // {
      //   path: '**',
      //   component: NotFoundComponent
      // }
    ]
  },
  {
    path: 'forget-password',
    loadChildren: () => import('./forget-password/forget-password.module').then(m => m.ForgetPasswordModule)
  },
  {
    path: 'confirm-password',
    loadChildren: () => import('./confirm-password/confirm-password.module').then(m => m.ConfirmPasswordModule)
  },
  {
    path: 'confirm-password-uuid',
    loadChildren: () => import('./confirm-password-uuid/confirm-password-uuid.module').then(m => m.ConfirmPasswordUuidModule)
  },
  // {
  //   path: 'miscellaneous',
  //   loadChildren: () => import('../miscellaneous/miscellaneous.module')
  //     .then(m => m.MiscellaneousModule),
  // },
  // {
  //   path: '**',
  //   component: NotFoundComponent,
  // }
];

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    RouterModule.forChild(routes),
    ReactiveFormsModule,
    SharedModule,
    PrimNGSharedModule,
    PrimeNgAllModule,
    // MiscellaneousModule
  ],
  declarations: [AuthComponent, LoginComponent],
  providers: [MessageService]
})
export class AuthModule { }
