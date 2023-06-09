import { Injectable } from "@angular/core";
import { HttpErrorResponse } from "@angular/common/http";
import { TranslateService } from '@ngx-translate/core';
import { MessageService } from 'primeng/api';

@Injectable({
  providedIn: 'root',
})
export class ErrorHandlingService {

  constructor(private messageService: MessageService, private translate: TranslateService) {
  }

  /*
   * HTTP Errors
   */
  showHttpResponseError(error: HttpErrorResponse): void {
      this.messageService.add({
        severity: 'error',
        summary: this.translate.instant('HTTP.ERROR.TITLE'),
        detail: this.httpErrorResponseToMessage(error)
      });
  }

  private httpErrorResponseToMessage(error: HttpErrorResponse): string {

    // If our custom -inner- 'error' exists, use our own error-reporting translation strings
    let translatedErrorMessage;
    if (error.error) {
      translatedErrorMessage = error.error.message
        ? this.translate.instant(`HTTP.ERROR.${error.error.message}`)
        : this.translate.instant('HTTP.ERROR.TIMEOUT');
    }

    // Otherwise, use our default Unknown-Error message, along with the auto-generated error message
    return translatedErrorMessage ?? this.translate.instant('HTTP.ERROR.UNKNOWN') + `: ${error.message}`;
  }

  /*
   * Errors in General
   */
  showErrorMessage(message?: string, title?: string): void {
    setTimeout(() => {
      this.messageService.add({
        severity: 'error',
        summary: title ? title : this.translate.instant('HTTP.ERROR.TITLE'),
        detail: message
      });
    });
  }

  clearErrors(): void {
    this.messageService.clear();
  }
}
