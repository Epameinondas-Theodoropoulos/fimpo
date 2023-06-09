/* eslint-disable no-underscore-dangle */
/* eslint-disable @typescript-eslint/naming-convention */
import { Injectable, OnDestroy } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, from, Observable, of, Subscription, throwError } from 'rxjs';
import { map, switchMap, take, tap } from 'rxjs/operators';
import { User } from '../shared/models/user.model';
import { StorageService } from '../shared/services/storage.service';
import { ApplicationHttpClient } from '../shared/services/base-data.service';
import { environment } from '../../environments/environment';
import { Address } from '../shared/models/Address.model';
// import { AngularFirestore, AngularFirestoreDocument } from '@angular/fire/compat/firestore';
// import { AngularFireAuth } from '@angular/fire/compat/auth';
import { Router } from '@angular/router';
import { SpinnerLoaderService } from '../shared/services/spinner-loader.service';
// import { AngularFireDatabase, AngularFireList, AngularFireObject } from '@angular/fire/compat/database';
import { SubscriptionEnum, UserEnum } from '../shared/enums/enums.model';
import { ErrorHandlingService } from '../error-handling/error-handling.service';
import { ElectronService } from '../core/services';
export interface AuthResponseData {
  token: string;
  email: string;
  userId: string;
  firstName: string;
  lastName: string;
  phone: string | null;
  image: string | null;
  rememberMe: boolean;
  type: UserEnum;
  address: Address | null;
  subscription: SubscriptionEnum;
  emailVerified: boolean;
}

// export interface FirebaseAuthResponseData {
//   kind: string;
//   idToken: string;
//   email: string;
//   refreshToken: string;
//   localId: string;
//   expiresIn: string;
//   registered?: boolean;
// }

@Injectable({
  providedIn: 'root'
})
export class AuthService implements OnDestroy {
  // ta vgazoume giati tha kanoyme diaforetika twra to authentication.
  private _userIsAuthneticated = false; // kanonika false. to kanoume tru gia na mhn patame synexeia login
  private _userId: string | null = null;
  private _user = new BehaviorSubject<User | null>(null);
  // private _userData = new BehaviorSubject<UserData | null>(null); // Save logged in user data
  private rememberLogin = true;
  // userRef: AngularFireObject<any>;
  // usersRef: AngularFireList<any>;
  private activeLogoutTimer: any;
  reAuthenticateSub!: Subscription;

  get user() {
    return this._user.asObservable().pipe(
      map(user => {
        if (user) {
          return user;
        } else {
          return null;
        }
      })
    );
  }

  get userIsAuthneticated() {
    return this._user.asObservable().pipe(
      map(user => {
        if (user) {

          return !!user.token;
        } else {
          return false;
        }
      }) //gyrnaei ena boolean
    );
  }

  get userId() {
    //  return this._userId;
    return this._user.asObservable().pipe(
      map(user => {
        if (user) {
          return user.userId;
        } else {
          return null;
        }
      }) //gyrnaei ena string
    );
  }

  get token() {
    return this._user.asObservable().pipe(
      map(user => {
        if (user) {
          return user.token;
        } else {
          return null;
        }
      })
    );
  }

  get name() {
    return this._user.asObservable().pipe(
      map(user => {
        if (user) {
          return { firstName: user.firstName, lastName: user.lastName };
        } else {
          return null;
        }
      })
    );
  }

  get email() {
    return this._user.asObservable().pipe(
      map(user => {
        if (user) {
          return user.email;
        } else {
          return null;
        }
      })
    );
  }

  get phone() {
    return this._user.asObservable().pipe(
      map(user => {
        if (user) {
          // let phoneBackEnd: IonIntlTelInputModel = {
          //   dialCode: '+30',
          //   internationalNumber: '+306970564560',
          //   isoCode: 'gr',
          //   nationalNumber: '6970564560'
          // }
          return user.phone;
        } else {
          return null;
        }
      })
    );
  }

  get image() {
    return this._user.asObservable().pipe(
      map(user => {
        if (user) {
          return user.image;
        } else {
          return null;
        }
      })
    );
  }

  get rememberMe() {
    return this._user.asObservable().pipe(
      map(user => {
        if (user) {
          return user.rememberMe;
        } else {
          return null;
        }
      })
    );
  }

  get isAdmin() {
    return this._user.asObservable().pipe(
      map(user => {
        if (user && user.type === UserEnum.ADMIN_USER) {
          return true;
        } else {
          return false;
        }
      })
    );
  }

  // get userData(): Observable<any> {
  //   return this._userData.asObservable().pipe(map(userData => ({
  //     firstName: userData?.firstName,
  //     lastName: userData?.lastName,
  //     email: userData?.email,
  //     phone: userData?.phone,
  //   })));
  // }


  constructor(
    private appHttpClient: ApplicationHttpClient,
    private storage: StorageService,
    private errorHandlingService: ErrorHandlingService,
    private router: Router,
    private spinnerLoaderService: SpinnerLoaderService,
    public http: HttpClient,
    private electronService: ElectronService
  ) {
  }

  autoLogin(guard?: string): Observable<boolean> {
    // return from(this.storage.get('authUserData'))
    if (this.electronService.ipcRenderer) {
      return from(this.electronService.ipcRenderer?.invoke('get_authUserData'))
        .pipe(
          switchMap(storedData => {
            debugger;
            if (!storedData) {
              return of(null);
            }

            if (!storedData.rememberMe) {
              return of(null);
            }

            const request = {
              id: storedData.userId,
              token: storedData.token
            };

            return this.appHttpClient.post<AuthResponseData | null>(environment.endpoints.auth.autologin, request);
          }),
          map((storedData: AuthResponseData | null) => {
            debugger;
            if (!storedData) {
              return null;
            }

            const user = new User(
              storedData.userId,
              storedData.firstName,
              storedData.lastName,
              storedData.email,
              storedData.phone,
              storedData.image,
              storedData.rememberMe,
              storedData.type,
              storedData.address,
              storedData.subscription,
              storedData.emailVerified,
              storedData.token,
            );

            return user;
          }),
          tap((user: User | null) => {
            if (user) {
              this._user.next(user);
              this.storeAuthData(user);
              // this.autoLogout(user.tokenDuration);
            }
          }),
          map(user => !!user)
        );
    }
    return of(false);
  }

  // autoLogin(guard?: string): Observable<boolean> {
  //   // this.storage.set('authUserData', STORE_USERS[0]);
  //   return from(this.storage.get('authUserData'))
  //     .pipe(
  //       switchMap((storedData: AuthResponseData) => {
  //         if (!storedData) {
  //           return of(null);
  //         }

  //         if (!storedData.rememberMe) {
  //           return of(null);
  //         }
  //         return of(storedData);
  //       }),
  //       map((storedData: any | null) => {
  //         if (!storedData) {
  //           return null;
  //         }

  //         const user = new User(
  //           storedData.userId,
  //           storedData.email,
  //           storedData.token,
  //           storedData.expiresIn,
  //           storedData.refreshToken
  //         );

  //         return user;
  //       }),
  //       tap((user: User | null) => {
  //         if (user) {
  //           this._user.next(user);

  //           // this.autoLogout(user);
  //         }
  //       }),
  //       map(user => !!user)
  //     );
  // }


  // reAuthenticate(user: FirebaseUser): Observable<any> {
  //   const request = {
  //     grant_type: 'refresh_token',
  //     refresh_token: user.refreshToken
  //   };

  //   return this.http.post<any>(`https://securetoken.googleapis.com/v1/token?key=${environment.firebaseConfig.apiKey}`, request).pipe(
  //     tap((resp: any) => {
  //       const refreshedUser = new FirebaseUser(
  //         user.id,
  //         user.email,
  //         resp.id_token,
  //         resp.expires_in,
  //         resp.refresh_token
  //       );
  //       console.log(this.reAuthenticateSub);

  //       this.reAuthenticateSub?.unsubscribe();

  //       this._user.next(refreshedUser);
  //       // this.autoLogout(refreshedUser);
  //       this.storeAuthData(refreshedUser.token, refreshedUser.expiresIn, refreshedUser.refreshToken);
  //     })
  //   );
  // }


  // Auth logic to run auth providers
  // authLogin(provider: any) {
  //   return this.afAuth
  //     .signInWithPopup(provider)
  //     .then((result) => {

  //       this.router.navigate(['fimpo']);
  //       this.setFirebaseUserData(result.user);
  //     })
  //     .catch((error) => {
  //       this.errorHandlingService.showHttpResponseError(error);
  //     });
  // }

  /*
  autoLoginFirebase(guard?: string): Observable<boolean> {
    //to from pairnei ena promise kai thn akouei kai thn metatrepei se ena observable
    return from(this.storage.get('user'))
      .pipe(
        switchMap((storedData: FirebaseUser) => {
          if (!storedData) {
            return of(null);
          }

          if (!storedData.rememberMe) {
            return of(null);
          }

          const request = {
            id: storedData.id,
            token: storedData.token
          }

          return this.appHttpClient.post<AuthResponseData>(environment.endpoints.auth.autologin, request)
            .pipe(
              map((userData: AuthResponseData) => {

                const storedData: AuthResponseData = {
                  id: userData.id,
                  name: userData.name,
                  email: userData.email,
                  token: userData.token,
                  phone: userData.phone,
                  image: userData.image,
                  rememberMe: userData.rememberMe,
                  type: userData.type,
                  address: userData.address,
                  emailVerified: userData.emailVerified,
                  uid: userData.uid
                }
                return storedData;
              }))
        }),
        map((storedData: AuthResponseData | null) => {
          if (!storedData) {
            return null;
          }

          const user = new User(
            storedData.id,
            storedData.name,
            storedData.email,
            storedData.phone,
            storedData.image,
            storedData.rememberMe,
            storedData.type,
            storedData.address,
            storedData.emailVerified,
            storedData.token,
            storedData.uid,
          );

          return user;
        }),
        tap((user: User | null) => {
          if (user) {
            this._user.next(user);
            this.storeAuthData(user);
            if (user.type === UserEnum.ADMIN_USER) {
            }
            // this.autoLogout(user.tokenDuration);
          }
        }),
        map(user => {
          return !!user;
        })
      );
  }
  */

  // Sign in with email/password
  // signIn(credentials: { email: string, password: string, rememberMe: boolean }) {
  //   return this.afAuth
  //     .signInWithEmailAndPassword(credentials.email, credentials.password)
  //     .then((result) => {

  //       this.setFirebaseUserData(result.user);
  //     })
  //     .catch((error) => {
  //       this.errorHandlingService.showHttpResponseError(error);
  //     });
  // }


  login(credentials: { email: string; password: string }) {
    const request = credentials;
    return this.appHttpClient.post<AuthResponseData>(environment.endpoints.auth.login, request)
      .pipe(
        tap(this.setUserData.bind(this))
      );
  }

  logout(): void {
    this._userIsAuthneticated = false;
    this._user.next(null);
    // this.storage.remove('authUserData');
    this.electronService.ipcRenderer?.send('remove_authUserData');
    this.router.navigate(['auth/login']);
  }


  private parseName(input: string) {
    const fullName = input || '';
    const result = Object();

    if (fullName.length > 0) {
      // const nameTokens = fullName.match(/[Α-ΩΊΪΌΆΈΎΫΉΏ][α-ωίϊΐόάέύϋΰήώ]+|[Α-ΩΊΪΌΆΈΎΫΉΏ][α-ωίϊΐόάέύϋΰήώ]+/g) || [];
      const nameTokens = fullName.match(/[A-Za-z][a-z]+|[A-Za-z][a-z]+/g) || [];
      if (nameTokens.length > 3) {
        result.firstName = nameTokens.slice(0, 2).join(' ');
      } else {
        result.firstName = nameTokens.slice(0, 1).join(' ');
      }

      if (nameTokens.length > 2) {
        result.lastName = nameTokens.slice(-2, -1).join(' ');
        result.secondLastName = nameTokens.slice(-1).join(' ');
      } else {
        result.lastName = nameTokens.slice(-1).join(' ');
        result.secondLastName = '';
      }
    }
    return result;
  }

  private setUserData(userData: AuthResponseData): void {
    debugger;
    const user = new User(
      userData.userId,
      userData.firstName,
      userData.lastName,
      userData.email,
      userData.phone,
      userData.image,
      userData.rememberMe,
      userData.type,
      userData.address,
      userData.subscription,
      userData.emailVerified,
      userData.token,
    );
    debugger;
    this._user.next(user);
    this.storeAuthData(user);
  }

  private storeAuthData(user: User): void {
    debugger;
    this.electronService.ipcRenderer?.invoke('set_authUserData', user).then(resp => {
      if (resp === 'success') {
        debugger;
      }
    });
    // this.storage.set('authUserData', user); // to theloume gia to autologin
  }

  // fetchFirebaseUserData(): Observable<any> {
  //   return this.userId.pipe(
  //     take(1),
  //     switchMap(userId => {
  //       if (!userId) {

  //         this.errorHandlingService.showErrorMessage('User not found! fetchFirebaseUserData');
  //       }

  //       return this.http.post<any>(environment.authFirebase + `lookup?key=${environment.firebaseConfig.apiKey}`, {
  //         idToken: userId
  //       });
  //     })
  //   );
  // }

  // fetchUserData(): Observable<AuthResponseData> {
  //   let fetchedToken: string;
  //   let fetchedUserId: string | null;
  //   let userDataResp: AuthResponseData;
  //   return this.userId.pipe(
  //     take(1),
  //     switchMap(userId => {
  //       if (!userId) {
  //         this.errorHandlingService.showErrorMessage('User not found! fetchUserData 1');
  //       }

  //       fetchedUserId = userId;

  //       return this.token;
  //     }),
  //     take(1),
  //     switchMap(token => {
  //       if (!token) {
  //         return throwError(() => new Error('User not found! fetchUserData 2'));
  //       }

  //       fetchedToken = token;

  //       // return this.http.get<any>(environment.firebaseUrl + `userData.json?orderBy="userId"&equalTo="${userId}"&print=pretty`)
  //       return this.appHttpClient.get<{ [key: string]: UserDataI }>
  //         (`/userData.json?orderBy="userId"&equalTo="${fetchedUserId}"&auth=${fetchedToken}`);
  //     }),
  //     switchMap(userData => {
  //       if (!userData) {
  //         return throwError(() => new Error('No user data found'));
  //       }
  //       for (const key in userData) {
  //         if (userData[key]) {
  //           userDataResp = {
  //             id: key,
  //             userId: userData[key].userId,
  //             address: userData[key].address,
  //             email: userData[key].email,
  //             image: userData[key].image,
  //             firstName: userData[key].firstName,
  //             lastName: userData[key].lastName,
  //             phone: userData[key].phone,
  //             rememberMe: userData[key].rememberMe,
  //             token: '',
  //             type: userData[key].type,
  //             // expiresIn: userData[key].expiresIn
  //           };
  //         }
  //       }

  //       // return this.http.get<any>(environment.firebaseUrl + `userData.json?orderBy="userId"&equalTo="${userId}"&print=pretty`)
  //       return this.appHttpClient.get<{ [key: string]: Address }>
  //         (`/address.json?orderBy="userId"&equalTo="${userDataResp.userId}"&auth=${fetchedToken}`);
  //     }),
  //     map(address => {
  //       for (const key in address) {
  //         if (address[key]) {
  //           userDataResp = {
  //             ...userDataResp,
  //             address: {
  //               address: address[key].address,
  //               city: address[key].city,
  //               coordinates: address[key].coordinates,
  //               postalCode: address[key].postalCode
  //             }
  //           };
  //         }
  //       }

  //       return userDataResp;
  //     }),
  //     tap(userData => {
  //       const UserDataDetails: UserData = new UserData(
  //         userData.id,
  //         userData.userId,
  //         userData.firstName,
  //         userData.lastName,
  //         userData.email,
  //         userData.phone,
  //         userData.image,
  //         true,
  //         userData.type,
  //         userData.address
  //       );

  //       this._userData.next(UserDataDetails);
  //     })
  //   );
  // }

  // fetchUserDataOnly(): Observable<AuthResponseData> {
  //   let fetchedToken: string;
  //   let fetchedUserId: string | null;
  //   let userDataResp: AuthResponseData;
  //   return this.userId.pipe(
  //     take(1),
  //     switchMap(userId => {
  //       if (!userId) {
  //         this.errorHandlingService.showErrorMessage('User not found! fetchUserDataOnly 1');
  //       }

  //       fetchedUserId = userId;

  //       return this.token;
  //     }),
  //     take(1),
  //     switchMap(token => {
  //       debugger;
  //       if (!token) {
  //         return throwError(() => new Error('User not found! fetchUserDataOnly 2'));
  //       }

  //       fetchedToken = token;
  //       return this.appHttpClient.get<{ [key: string]: UserDataI }>
  //         (`/userData.json?orderBy="userId"&equalTo="${fetchedUserId}"&auth=${fetchedToken}`);
  //     }),
  //     switchMap(userData => {
  //       if (!userData) {
  //         return throwError(() => new Error('No user data found'));
  //       }
  //       for (const key in userData) {
  //         if (userData[key]) {
  //           userDataResp = {
  //             id: key,
  //             userId: userData[key].userId,
  //             address: userData[key].address,
  //             email: userData[key].email,
  //             image: userData[key].image,
  //             firstName: userData[key].firstName,
  //             lastName: userData[key].lastName,
  //             phone: userData[key].phone,
  //             rememberMe: userData[key].rememberMe,
  //             token: '',
  //             type: userData[key].type
  //           };
  //         }
  //       }

  //       return this.appHttpClient.get<{ [key: string]: Address }>
  //         (`/address.json?orderBy="userId"&equalTo="${userDataResp.userId}"&auth=${fetchedToken}`);
  //     }),
  //     map(address => {
  //       for (const key in address) {
  //         if (address[key]) {
  //           userDataResp = {
  //             ...userDataResp,
  //             address: {
  //               address: address[key].address,
  //               city: address[key].city,
  //               coordinates: address[key].coordinates,
  //               postalCode: address[key].postalCode
  //             }
  //           };
  //         }
  //       }

  //       return userDataResp;
  //     })
  //   );
  // }


  // updateUserInfo(newUserInfo: any): void {
  //   from(this.storage.get('authUserData'))
  //     .subscribe((storedData: AuthResponseData) => {
  //       if (!storedData) {
  //         return of(null);
  //       }

  //       const userNewMappedData: AuthResponseData = {
  //         id: storedData.id,
  //         name: storedData.name,
  //         email: newUserInfo.email,
  //         token: storedData.token,
  //         phone: newUserInfo.phone,
  //         image: newUserInfo.image,
  //         rememberMe: storedData.rememberMe,
  //         type: storedData.type,
  //         address: storedData.address,
  //         emailVerified: storedData.emailVerified,
  //         uid: storedData.uid
  //       }

  //       this.setUserData(userNewMappedData);
  //     });
  // }

  // updatePhone(newPhone: string): void {
  //   from(this.storage.get('authUserData'))
  //     .subscribe((storedData: AuthResponseData) => {
  //       if (!storedData) {
  //         return of(null);
  //       }
  //       const userNewMappedData: AuthResponseData = {
  //         id: storedData.id,
  //         name: storedData.name,
  //         email: storedData.email,
  //         token: storedData.token,
  //         rememberMe: storedData.rememberMe,
  //         phone: newPhone,
  //         image: storedData.image,
  //         type: storedData.type,
  //         address: storedData.address,
  //         emailVerified: storedData.emailVerified,
  //         uid: storedData.uid
  //       }

  //       this.setUserData(userNewMappedData);
  //     });
  // }

  // updateRememberMe(newRememberMe: boolean): void {
  //   from(this.storage.get('authUserData'))
  //   .subscribe(storedData => {
  //     if(!storedData) {
  //       return of(null);
  //     }
  //     let userNewMappedData: AuthResponseData = {
  //       id: storedData.id,
  //       email: storedData.email,
  //       token: storedData.token,
  //       rememberMe: newRememberMe,
  //       storeName: storedData.storeName,
  //       phone: storedData.phone,
  //       image: storedData.image,
  //       tin: storedData.tin
  //     }

  //     this.setUserData(userNewMappedData);
  //   });
  // }


  ngOnDestroy(): void {
    // if(this.activeLogoutTimer)
    // {
    //   clearTimeout(this.activeLogoutTimer);
    // }
  }
}
