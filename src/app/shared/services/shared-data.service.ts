/* eslint-disable no-underscore-dangle */
import { Injectable } from '@angular/core';
import { BehaviorSubject, EMPTY, Observable, fromEvent, merge, of, throwError, timer } from 'rxjs';
import { catchError, delay, map, switchMap, take, tap } from 'rxjs/operators';
import * as moment from 'moment';
import { Selection } from '../models/Selection.model';
import { ApplicationHttpClient } from './base-data.service';
import { TranslateService } from '@ngx-translate/core';
import { Notifications } from '../models/Notifications.model';
import { AuthService } from '../../auth/auth.service';

@Injectable({ providedIn: 'root' })
export class SharedDataService {

  private _notifications = new BehaviorSubject<Notifications[]>([]);

  get notifications() {
    return this._notifications.asObservable();
  }

  private _daytImes = new BehaviorSubject<Selection[]>([]);

  get dayTimesObs() {
    return this._daytImes.asObservable();
  }

  private _days = new BehaviorSubject<Selection[]>([]);

  get daysObs() {
    return this._days.asObservable();
  }

  private _months = new BehaviorSubject<Selection[]>([]);

  get monthsObs() {
    return this._months.asObservable();
  }

  private networkStatus = new BehaviorSubject<boolean>(navigator.onLine);

  get networkStatusObs() {
    return this.networkStatus.asObservable();
  }

  constructor(
    private authService: AuthService,
    private appHttpClient: ApplicationHttpClient,
    private translate: TranslateService
  ) { }

  fetchSharedData() {
    // this.fetchPromptCategories().subscribe(promptCategories => {
    //     this._promptCategories.next(promptCategories);
    // });

    // this.createDayTimes();
    this.createDays();
    this.createMonths();

    //vazoume kai alla paromoia pou theloume na ta paroume me to pou xekinisei h efarmogi kai na ta kalesoume opou theloume
    // mesa sthn efarmogi gia na ta paroume kateytheian
  }

  // getNotifications(): void {
  //   let interval$ = timer(0, 30000);
  //   interval$.pipe(
  //     switchMap(() => this.fetchNotifications())
  //   ).subscribe(userNotifications => {
  //     console.log('FETCH_NOTIFICATIONS');
  //     this._notifications.next(userNotifications);
  //   })
  // }

  // createDayTimes(): void {
  //   let dayTimes: Selection[] = [];
  //   for(let i = 1; i <= 24; i++) {
  //     let zero = i <= 9 ? '0' : null;
  //     for(let y = 0; y <= 1; y++) {
  //       let minutes = y === 0 ? '00' : '30';
  //       dayTimes.push({
  //         inactive: false,
  //         label: zero + i + ':' + minutes,
  //         value: zero + i + ':' + minutes
  //       });
  //     }
  //   }
  //   this._daytImes.next(dayTimes);
  // }

  createDays(): void {
    const days: Selection[] = this.initDays();
    this._days.next(days);
  }

  createMonths(): void {
    const days: Selection[] = this.initMonths();
    this._months.next(days);
  }

  initDays(): Selection[] {
    return [
      {
        label: 'GENERAL.DAYS.SUNDAY',
        value: 0,
        inactive: false
      },
      {
        label: 'GENERAL.DAYS.MONDAY',
        value: 1,
        inactive: false
      },
      {
        label: 'GENERAL.DAYS.TUESDAY',
        value: 2,
        inactive: false
      },
      {
        label: 'GENERAL.DAYS.WEDNESDAY',
        value: 3,
        inactive: false
      },
      {
        label: 'GENERAL.DAYS.THURSDAY',
        value: 4,
        inactive: false
      },
      {
        label: 'GENERAL.DAYS.FRIDAY',
        value: 5,
        inactive: false
      },
      {
        label: 'GENERAL.DAYS.SATURDAY',
        value: 6,
        inactive: false
      }
    ];
  }

  initMonths(): Selection[] {
    return [
      {
        label: this.translate.instant('GENERAL.MONTHS.JANUARY'),
        value: 1,
        inactive: false
      },
      {
        label: this.translate.instant('GENERAL.MONTHS.FEBRUARY'),
        value: 2,
        inactive: false
      },
      {
        label: this.translate.instant('GENERAL.MONTHS.MARCH'),
        value: 3,
        inactive: false
      },
      {
        label: this.translate.instant('GENERAL.MONTHS.APRIL'),
        value: 4,
        inactive: false
      },
      {
        label: this.translate.instant('GENERAL.MONTHS.MAY'),
        value: 5,
        inactive: false
      },
      {
        label: this.translate.instant('GENERAL.MONTHS.JUNE'),
        value: 6,
        inactive: false
      },
      {
        label: this.translate.instant('GENERAL.MONTHS.JULY'),
        value: 7,
        inactive: false
      },
      {
        label: this.translate.instant('GENERAL.MONTHS.AUGUST'),
        value: 8,
        inactive: false
      },
      {
        label: this.translate.instant('GENERAL.MONTHS.SEPTEMBER'),
        value: 9,
        inactive: false
      },
      {
        label: this.translate.instant('GENERAL.MONTHS.OCTOBER'),
        value: 10,
        inactive: false
      },
      {
        label: this.translate.instant('GENERAL.MONTHS.NOVEMBER'),
        value: 11,
        inactive: false
      },
      {
        label: this.translate.instant('GENERAL.MONTHS.DECEMBER'),
        value: 12,
        inactive: false
      }
    ];
  }


  getUtcOffset(date: Date): Date {
    return moment(date).add(moment(date).utcOffset(), 'minutes').toDate();
  }

  // To check internet connection stability
  checkNetworkStatus() {
    merge(
      fromEvent(window, 'online'),
      fromEvent(window, 'offline')
    )
      .pipe(map(() => navigator.onLine))
      .subscribe(status => {
        debugger;
        console.log('status', status);
        this.networkStatus.next(status);
      });
  }

  // deleteNotification(notification: Notifications, notifications: Notifications[]) {
  //   // this.appHttpClient.delete(notification.id)
  //   return of(true).pipe(
  //     tap(() => {
  //       const index = notifications.indexOf(notification);
  //       notifications.splice(index, 1);
  //       this._notifications.next(notifications);
  //     }),
  //     catchError(error => {
  //       return EMPTY;
  //     })
  //   );
  // }

  // private fetchNotifications(): Observable<Notifications[]> {
  //   const not = structuredClone(NOTIFICATIONS);
  //   return of(not)
  //   // return this.appHttpClient.get<Notifications[]>()
  //   .pipe(
  //     catchError(error => {
  //       // console.log('Error to fetch musics: ' + error);

  //       return EMPTY;
  //     })
  //   );
  // }
}
