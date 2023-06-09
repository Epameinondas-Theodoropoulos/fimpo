import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { SpinnerLoaderService } from '../../shared/services/spinner-loader.service';

@Component({
  selector: 'app-ngx-not-found',
  styleUrls: ['./not-found.component.scss'],
  templateUrl: './not-found.component.html',
})
export class NotFoundComponent implements OnInit {

  value = 10;

  constructor(
    private router: Router,
    private spinnerLoaderService: SpinnerLoaderService
  ) {
  }

  ngOnInit(): void {
    this.spinnerLoaderService.setLoading(false);
  }

  goToHome(): void {
    this.router.navigate(['auth']);
  }
}
