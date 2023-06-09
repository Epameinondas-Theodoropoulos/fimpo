import { Injectable } from '@angular/core';
import { CanLoad, Route, UrlSegment, Router, ActivatedRoute, CanActivate, UrlTree } from '@angular/router';
import { EMPTY, Observable, of } from 'rxjs';
import { take, tap, switchMap, catchError, map } from 'rxjs/operators';
import { AuthService } from '../../auth/auth.service';
import { ErrorHandlingService } from '../../error-handling/error-handling.service';


@Injectable({
  providedIn: 'root'
})
export class LoginGuard {


  constructor(private authService: AuthService, private router: Router, private errorHandlingService: ErrorHandlingService) { }
  canActivate():
    | Observable<boolean | UrlTree>
    | Promise<boolean | UrlTree>
    | boolean
    | UrlTree {
    return this.authService.userIsAuthneticated.pipe(
      switchMap(isAuthneticated => {
        if (isAuthneticated) {
          return of(true);
        } else {
          return this.authService.autoLogin();
        }
      }),
      map(userIsAuthneticated =>
        // Αν παει να κανει πρωτη φορα login θα γυρισει false που σημαινει θελουμε να παμε στο login. Οπότε γυρναει true.
        // Αν είναι συνδεδεμεμενος με autologin θα γυρισει true που σημαινει δεν θελουμε να μπει στο Login. Οπότε γυρναει false.
        // Αν πάει με link να μπει στο Login (αντιγραφη επικολληση) και είναι συνδεδεμένος με autologin θα γυρισει true που σημαίνειε
        // δεν θελουμε να μπει στο Login. Οπότε γυρνάει false.
        !userIsAuthneticated
      ),
      tap(userIsAuthneticated => {
        if (!userIsAuthneticated) {
          this.router.navigate(['fimpo']);
        }
      }),
      catchError(error => {
        this.errorHandlingService.showHttpResponseError(error);
        return EMPTY;
      })
    );
  }

}
