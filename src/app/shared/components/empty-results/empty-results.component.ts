import { Component, OnDestroy, OnInit } from '@angular/core';
import { LangChangeEvent, TranslateService } from '@ngx-translate/core';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-ngx-empty-results',
  templateUrl: './empty-results.component.html',
  styleUrls: ['./empty-results.component.scss']
})
export class EmptyResultsComponent implements OnInit, OnDestroy {

  message!: string;
  subs: Subscription[] = [];

  constructor(
    private translate: TranslateService
  ) { }

  ngOnInit(): void {
    this.subs.push(this.translate.onLangChange
      .subscribe((event: LangChangeEvent) => {
        this.getTranslations();
      }
      ));
    this.getTranslations();
  }

  getTranslations(): void {
    this.subs.push(this.translate.get([
      'GENERAL.EMPTY_RESULTS'
    ]).subscribe((translations) => {
      this.message = translations['GENERAL.EMPTY_RESULTS'];
    }));
  }

  ngOnDestroy(): void {
    this.subs.forEach(s => s?.unsubscribe());
  }
}
