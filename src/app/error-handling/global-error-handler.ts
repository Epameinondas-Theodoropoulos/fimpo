import { ErrorHandler, Injectable, NgZone } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';

import { ErrorHandlingService } from './error-handling.service';

@Injectable()
export class GlobalErrorHandler implements ErrorHandler {
  constructor(private errorHandlingService: ErrorHandlingService, private zone: NgZone) {}

  handleError(error: Error): void {

    this.zone.run(() => {
      // if (!(error instanceof HttpErrorResponse) && false){
      //   this.errorHandlingService.showErrorMessage(error.message);
      // }
    });

    console.error('Error from global error handler', error);
  }
}
