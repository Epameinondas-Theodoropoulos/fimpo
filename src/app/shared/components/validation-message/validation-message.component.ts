/* eslint-disable no-underscore-dangle */
//Core
import { Component, Input, OnDestroy, OnInit } from '@angular/core';
import { UntypedFormControl, ValidationErrors } from '@angular/forms';

//Common
import { LangChangeEvent, TranslateService } from '@ngx-translate/core';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-validation-message',
  templateUrl: './validation-message.component.html',
  styleUrls: ['./validation-message.component.scss']
})
export class ValidationMessageComponent implements OnInit, OnDestroy {

  // Translation Strings
  requireField!: string;
  maxLength!: string;
  minLength!: string;
  invalidEmail!: string;
  invalidAfm!: string;
  invalidIdentificationOrPassport!: string;
  invalidPhone!: string;
  invalidOnlyLetters!: string;
  invalidOnlyGreek!: string;
  invalidName!: string;
  invalidSeat!: string;
  invalidOnlyNumbers!: string;
  invalidOnlyBooleans!: string;

  /* Inner Variables */
  validationMessage!: string;
  displayMessage!: boolean;
  _displayEvenIfPristine!: boolean;
  _markAsTouched!: boolean;

  /* Inputs */
  @Input() control!: UntypedFormControl;

  @Input() set displayEvenIfPristine(val: boolean) {
    this._displayEvenIfPristine = val;
    this.shouldMessageBeShown();
  }

  @Input() set markAsTouched(val: boolean) {
    this._markAsTouched = val;
    this.shouldMessageBeShown();
  }

  subs: Subscription[] = [];

  constructor(
    private translate: TranslateService,
  ) {
    this.subs.push(this.translate.onLangChange
      .subscribe((event: LangChangeEvent) => {
        this.getTranslations();
      }));
  }

  ngOnInit(): void {
    this.getTranslations();
    this.shouldMessageBeShown();
    this.subs.push(this.control.statusChanges.subscribe(() => this.shouldMessageBeShown()));
  }

  // ngDoCheck(): void {
  //   this.shouldMessageBeShown();
  // }

  ngOnDestroy(): void {
    this.subs.forEach(s => s?.unsubscribe());
  }

  getTranslations(): void {
    this.subs.push(this.translate.get(['VALIDATION_MESSAGE.REQUIRED_FIELD',
      'VALIDATION_MESSAGE.MAX_LENGTH',
      'VALIDATION_MESSAGE.MIN_LENGTH',
      'VALIDATION_MESSAGE.INVALID_EMAIL',
      'VALIDATION_MESSAGE.INVALID_AFM',
      'VALIDATION_MESSAGE.INVALID_IDENTIFICATION_PASSPORT',
      'VALIDATION_MESSAGE.INVALID_PHONE',
      'VALIDATION_MESSAGE.INVALID_ONLY_GREEK',
      'VALIDATION_MESSAGE.INVALID_ONLY_LETTERS',
      'VALIDATION_MESSAGE.INVALID_NAME',
      'VALIDATION_MESSAGE.INVALID_SEAT',
      'VALIDATION_MESSAGE.INVALID_ONLY_NUMBERS',
      'VALIDATION_MESSAGE.INVALID_ONLY_BOOLEANS',
    ])
      .subscribe((translations) => {
        this.requireField = translations['VALIDATION_MESSAGE.REQUIRED_FIELD'];
        this.maxLength = translations['VALIDATION_MESSAGE.MAX_LENGTH'];
        this.minLength = translations['VALIDATION_MESSAGE.MIN_LENGTH'];
        this.invalidEmail = translations['VALIDATION_MESSAGE.INVALID_EMAIL'];
        this.invalidAfm = translations['VALIDATION_MESSAGE.INVALID_AFM'];
        this.invalidIdentificationOrPassport = translations['VALIDATION_MESSAGE.INVALID_IDENTIFICATION_PASSPORT'];
        this.invalidPhone = translations['VALIDATION_MESSAGE.INVALID_PHONE'];
        this.invalidOnlyLetters = translations['VALIDATION_MESSAGE.INVALID_ONLY_LETTERS'];
        this.invalidOnlyGreek = translations['VALIDATION_MESSAGE.INVALID_ONLY_GREEK'];
        this.invalidName = translations['VALIDATION_MESSAGE.INVALID_NAME'];
        this.invalidSeat = translations['VALIDATION_MESSAGE.INVALID_SEAT'];
        this.invalidOnlyNumbers = translations['VALIDATION_MESSAGE.INVALID_ONLY_NUMBERS'];
        this.invalidOnlyBooleans = translations['VALIDATION_MESSAGE.INVALID_ONLY_BOOLEANS'];
      }));
  }

  mapMessage(errors: ValidationErrors) {
    if (errors.required) {
      this.validationMessage = this.requireField;
    }
    if (errors.maxlength) {
      this.validationMessage = this.maxLength;
    }
    if (errors.minlength) {
      const message: string = this.minLength.replace('{}', errors.minlength.requiredLength);
      this.validationMessage = message;
    }
    if (errors.email) {
      this.validationMessage = this.invalidEmail;
    }
    if (errors.invalidAfm) {
      this.validationMessage = this.invalidAfm;
    }
    if (errors.invalidIdentificationOrPassport) {
      this.validationMessage = this.invalidIdentificationOrPassport;
    }
    if (errors.invalidPhone) {
      this.validationMessage = this.invalidPhone;
    }
    if (errors.invalidOnlyLetters) {
      this.validationMessage = this.invalidOnlyLetters;
    }
    if (errors.invalidOnlyGreek) {
      this.validationMessage = this.invalidOnlyGreek;
    }
    if (errors.invalidName) {
      this.validationMessage = this.invalidName;
    }
    if (errors.invalidSeat) {
      this.validationMessage = this.invalidSeat;
    }
    if (errors.invalidOnlyNumbers) {
      this.validationMessage = this.invalidOnlyNumbers;
    }
    if (errors.invalidOnlyBooleans) {
      this.invalidOnlyBooleans = this.invalidOnlyBooleans;
    }
  }

  shouldMessageBeShown(): void {
    const temp = this.control.invalid && (this.control.dirty || this.control.touched || this._displayEvenIfPristine);
    this.displayMessage = temp;

    if (this._markAsTouched) {
      this.control.markAsTouched();
    }

    if (this.control.errors && this.displayMessage) {
      this.mapMessage(this.control.errors);
    }
  }
}
