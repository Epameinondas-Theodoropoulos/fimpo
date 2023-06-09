import { Injectable } from '@angular/core';
import {
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpInterceptor
} from '@angular/common/http';
import { EMPTY, Observable, throwError } from 'rxjs';
import { catchError, delay, finalize, map, retryWhen, switchMap, take, tap } from 'rxjs/operators';
import { AuthService } from './auth.service';
import { Router } from '@angular/router';
import { ErrorCodesEnum } from './../shared/models/enums.model';

@Injectable({
  providedIn: 'root'
})
export class RestInterceptor implements HttpInterceptor {
  constructor(
    public authService: AuthService,
    private router: Router,
  ) { }
  intercept(request: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    if (true) {

      // if(request.url.includes(environment.endpoints.store.reservation)) {


      // this.loadingCtrl.getTop().then(hasLoading => {
      //   if(!hasLoading) {
      //     this.loadingCtrl.create({
      //       spinner: 'circular',
      //       translucent: true
      //     }).then(loading => loading.present())
      //   }
      // });

      return next.handle(request)
        .pipe(
          retryWhen(err => {
            let retries = 1;
            return err.pipe(
              delay(1000),
              tap(() => {
                // this.showRetryToast(retries)
              }),
              map(error => {
                if (retries++ === 3) {
                  throw error;
                }
                return error;
              })
            )
          }),
          catchError(err => {
            //
            console.log('Rest Error: ', err)
            // this.errorService.presentFailedAlert('Οουπς',err.message)//err.error['msg']
            return throwError(ErrorCodesEnum.NO_CONNECTION_ESTABILISHED);
          }),
          finalize(() => {
            //
            // this.loadingCtrl.getTop().then(hasLoading => {
            //   if(hasLoading) {
            //     this.loadingCtrl.dismiss();
            //   }
            // });
          })
        );
    }
    // return next.handle(request);
  }


  // async showRetryToast(retryCount) {
  //   const toast = await this.toastCtrl.create({
  //     message: `Προσπάθεια σύνδεσης: ${retryCount}/3`,
  //     duration: 1000
  //   })
  //   await toast.present();
  // }

}

