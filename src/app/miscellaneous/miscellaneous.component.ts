import { Component } from '@angular/core';
import { SpinnerLoaderService } from '../shared/services/spinner-loader.service';

@Component({
  selector: 'app-ngx-miscellaneous',
  template: `
    <router-outlet></router-outlet>
  `,
})
export class MiscellaneousComponent {

  constructor(private spinnerLoaderService: SpinnerLoaderService) {
    this.spinnerLoaderService.setLoading(false);
  }
}
