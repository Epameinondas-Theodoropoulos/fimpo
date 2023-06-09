import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { DetailRoutingModule } from './detail/detail-routing.module';
import { AuthGuard } from './auth/auth.guard';
import { NotFoundComponent } from './miscellaneous/not-found/not-found.component';

const routes: Routes = [
  {
    path: 'auth',
    loadChildren: () => import('./auth/auth.module')
      .then(m => m.AuthModule),
  },
  {
    path: 'fimpo',
    loadChildren: () => import('./fimpo/fimpo.module')
      .then(m => m.FimpoModule),
    canLoad: [AuthGuard]
  },
  {
    path: 'miscellaneous',
    loadChildren: () => import('./miscellaneous/miscellaneous.module')
      .then(m => m.MiscellaneousModule),
  },
  { path: '', redirectTo: 'fimpo/home', pathMatch: 'full' },
  {
    path: '**',
    component: NotFoundComponent
  }
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, {}),
    // HomeRoutingModule,
    DetailRoutingModule
  ],
  exports: [RouterModule]
})
export class AppRoutingModule { }
