import { Injectable } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { PrimeNGConfig } from 'primeng/api';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class TranslateConfigService {

  constructor(
    private translate: TranslateService,
    private config: PrimeNGConfig,

  ) {
      // this language will be used as a fallback when a translation isn't found in the current language
      // translate.setDefaultLang(environment.defaultLanguage);

      // // the lang to use, if the lang isn't available, it will use the current loader to get them
      const locale = localStorage.getItem('locale');
      translate.use(locale ? locale : 'en');
      translate.get('GENERAL.primeng').subscribe(res => this.config.setTranslation(res));

   }

  getDefaultLanguage(): string {
    let language = this.translate.getDefaultLang()//this.translate.getBrowserLang();
    this.translate.setDefaultLang(language);
    return language;
  }

  setLanguage(setLang: string): void {
    this.translate.use(setLang);
    this.translate.get('GENERAL.primeng').subscribe(res => this.config.setTranslation(res));
    localStorage.setItem('locale', setLang);
  }

}
