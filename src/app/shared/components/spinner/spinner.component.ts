import { Component } from '@angular/core';
import { SpinnerLoaderService } from '../../services/spinner-loader.service';

@Component({
  selector: 'app-spinner',
  templateUrl: './spinner.component.html',
  styleUrls: ['./spinner.component.scss']
})
export class SpinnerComponent {

  constructor(public loader: SpinnerLoaderService) { }

}
