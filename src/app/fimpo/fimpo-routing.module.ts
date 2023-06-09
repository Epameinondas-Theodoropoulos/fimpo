import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { FimpoComponent } from './fimpo.component';
import { HomeComponent } from './home/home.component';
import { NotFoundComponent } from '../miscellaneous/not-found/not-found.component';
import { FirstStepComponent } from './home/first-step/first-step.component';
import { SecondStepComponent } from './home/second-step/second-step.component';

const routes: Routes = [
  {
    path: '',
    component: FimpoComponent,
    children: [
      {
        path: 'home',
        component: HomeComponent,
        children: [
          {
            path: 'first-step',
            component: FirstStepComponent,
          },
          {
            path: 'second-step',
            component: SecondStepComponent,
          },
        ]
        // resolve: {
        //   EnergyPlantsResolver
        // }
      },

      { path: '', redirectTo: 'home', pathMatch: 'full' },
      {
        path: '**',
        component: NotFoundComponent,
      }
    ]
  },
  { path: '', redirectTo: 'fimpo/home', pathMatch: 'full' },
  {
    path: '**',
    component: NotFoundComponent,
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class FimpoRoutingModule { }
