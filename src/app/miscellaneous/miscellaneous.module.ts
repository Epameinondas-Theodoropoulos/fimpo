import { NgModule } from '@angular/core';
import { PrimeNgAllModule } from '../shared/primeng-all.module';
import { MiscellaneousRoutingModule } from './miscellaneous-routing.module';
import { MiscellaneousComponent } from './miscellaneous.component';
import { NotFoundComponent } from './not-found/not-found.component';
import { MessageService, SharedModule as PrimNGSharedModule } from 'primeng/api';

@NgModule({
  imports: [
    MiscellaneousRoutingModule,
    PrimNGSharedModule,
    PrimeNgAllModule,
  ],
  declarations: [
    MiscellaneousComponent,
    NotFoundComponent,
  ],
})
export class MiscellaneousModule { }
