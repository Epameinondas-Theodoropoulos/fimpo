import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { TranslateModule } from '@ngx-translate/core';

// import { NotFoundComponent } from './components/';
import { WebviewDirective } from './directives/';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HeaderComponent } from './components/header/header.component';
import { BlockDivComponent } from './components/block-div/block-div.component';
import { EmptyResultsComponent } from './components/empty-results/empty-results.component';
import { PassowordStrengthBarComponent } from './components/password-strength-bar/password-strength-bar.component';
import { LocalizedDatePipe } from './pipes/LocalizeShortTimeDatePipe';
import { LocalizedMediumDatePipe } from './pipes/LocalizeMediumDatePipe';
import { PrimeNgAllModule } from './primeng-all.module';
import { FooterComponent } from './components/footer/footer.component';
import { ValidationMessageComponent } from './components/validation-message/validation-message.component';

@NgModule({
  declarations: [
    // NotFoundComponent,
    WebviewDirective,
    HeaderComponent,
    BlockDivComponent,
    EmptyResultsComponent,
    PassowordStrengthBarComponent,
    LocalizedDatePipe,
    LocalizedMediumDatePipe,
    FooterComponent,
    ValidationMessageComponent
  ],
  imports: [CommonModule, TranslateModule, FormsModule, PrimeNgAllModule],
  exports: [
    TranslateModule,
    WebviewDirective,
    FormsModule,
    ReactiveFormsModule,
    // NotFoundComponent,
    WebviewDirective,
    HeaderComponent,
    BlockDivComponent,
    EmptyResultsComponent,
    PassowordStrengthBarComponent,
    LocalizedDatePipe,
    LocalizedMediumDatePipe,
    FooterComponent,
    ValidationMessageComponent
  ]
})
export class SharedModule { }
