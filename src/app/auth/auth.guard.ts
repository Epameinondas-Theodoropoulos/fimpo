import { Injectable } from '@angular/core';
import { CanLoad, Route, UrlSegment, Router, ActivatedRoute } from '@angular/router';
import { EMPTY, Observable, of } from 'rxjs';
import { take, tap, switchMap, catchError } from 'rxjs/operators';
import { StorageService } from '../shared/services/storage.service';
import { AuthService } from './auth.service';
import { ErrorHandlingService } from '../error-handling/error-handling.service';



// to CanLoad trexei prin o kwdikas tou lazi load ginei fetch. To theloume epeidh exoume lazy load
/// dioti me to CanActivate tha itan lathos. Kai ayto giati me to lazy load tha katevaine o kwdikas
// prin ektelestei to Guard

//It's called when the suer want to go to /home
@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanLoad {

  constructor(
    private authService: AuthService,
    private router: Router,
    private activatedRoute: ActivatedRoute,
    private storage: StorageService,
    private errorHandlingService: ErrorHandlingService
  ) { }
  canLoad(
    route: Route,
    segments: UrlSegment[],
  ): Observable<boolean> | Promise<boolean> | boolean {
    console.log('Auth Guard');
    return this.authService.userIsAuthneticated
      .pipe(
        take(1),
        //ftiaxame to autologin , opote prosthetoume thn swtichMap kai kanoume ton elegxo na doume an mporei na kanei autologin
        switchMap(isAuthneticated => {
          if (!isAuthneticated) {
            return this.authService.autoLogin();
          }
          else {
            return of(isAuthneticated);
          }
        }),
        tap((isAuthneticated) => {
          if (!isAuthneticated) {
            if (!this.router.url.includes('/auth')) {
              this.router.navigate(['auth']);
            }
          }
        }),
        catchError(error => {
          debugger;
          this.errorHandlingService.showHttpResponseError(error);
          return EMPTY;
        })
      );
  }

}
