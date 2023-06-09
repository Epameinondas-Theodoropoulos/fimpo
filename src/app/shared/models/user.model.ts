/* eslint-disable no-underscore-dangle */
// import { IonIntlTelInputModel } from "ion-intl-tel-input";

import { SubscriptionEnum, UserEnum } from '../enums/enums.model';
import { Address } from './Address.model';

export class User {
  constructor(
    public userId: string,
    public firstName: string,
    public lastName: string,
    public email: string,
    public phone: string | null,
    public image: string | null,
    public rememberMe: boolean,
    public type: UserEnum,
    public address: Address | null,
    public subscription: SubscriptionEnum,
    public emailVerified: boolean,
    private _token: string,
  ) { }


  get token() {
    // if(!this.tokenExpirationDate || this.tokenExpirationDate <= new Date()) //mas dinei thn current hmerominia
    // {
    //     return null;
    // }
    return this._token;
  }
}

// export interface UserDataI {
//   id: string;
//   userId: string;
//   firstName: string;
//   lastName: string;
//   email: string;
//   phone: string | null;
//   image: string | null;
//   rememberMe: boolean;
//   type: UserEnum;
//   address: Address | null;
// }


// export class FirebaseUser {
//   constructor(
//     public id: string, //localId --> auto pou einai Authentication --> User uid
//     public email: string,
//     private tokenP: string,
//     private expiresInP: string,
//     private refreshTokenP: string
//   ) { }

//   get token() {
//     // if(!this.tokenExpirationDate || this.tokenExpirationDate <= new Date()) //mas dinei thn current hmerominia
//     // {
//     //     return null;
//     // }
//     return this.tokenP;
//   }

//   get expiresIn() {
//     return this.expiresInP;
//   }

//   get refreshToken() {
//     return this.refreshTokenP;
//   }
// }
