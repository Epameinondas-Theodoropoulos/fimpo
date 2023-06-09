import { Injectable } from '@angular/core';
import { EMPTY, of, throwError } from 'rxjs';
import { catchError, switchMap, take } from 'rxjs/operators';
import { AuthService } from '../auth.service';
import { Toast } from 'primeng/toast';
import { MessageService } from 'primeng/api';

@Injectable({
  providedIn: 'root'
})
export class ForgetPasswordService {
  constructor(
    private authService: AuthService,
    private messageService: MessageService
  ) { }

  forgetPasswordSendUuidToEmail(emailInput: string) {
    return of(true);
  }

  confirmPassword(password: string) {
    return of(true)
      .pipe(
        catchError(error =>
          // this.errorService.presentFailedAlert('Οουπς', 'Βάλατε λάθος κωδικό');
          EMPTY
          // return throwError(ErrorCodesEnum.NO_CONNECTION_ESTABILISHED);
        ));
  }


  confirmationSendUuidFromEmail(emailCode: string) {
    const request = {
      emailCode
    };

    // return this.appHttpClient.post(environment.endpoints.store., request);
    return of(true);;
  }

  passwordChangeToast(success: boolean) {
    let detail = '';
    let summary: string;
    let severity: string;
    if (success) {
      severity = 'success';
      summary = `Password successfully changed`;
    } else {
      severity = 'danger';
      summary = 'Something went wrong';
      detail = `The code that you inserted does not exist!`;
    }
    this.messageService.add({
      key: 'auth-toast',
      severity: 'success',
      summary,
      detail
    });
  }

}
