/* eslint-disable max-len */
import { ServerRespEnum, StoreTypeIdEnum, SubscriptionEnum, UserEnum } from '../../src/app/shared/enums/enums.model';
import { AuthResponseData } from '../../src/app/auth/auth.service';
import { addListener } from 'process';
import { USER_IMAGE } from '../../src/assets/images/mock-images';



export class AuthService {

  static login(email: string, password: string): AuthResponseData {
    const user: AuthResponseData = {
      userId: '1000',
      token: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1bmlxdWVfbmFtZSI6InNpbXBsZSIsImVtYWlsIjoic2ltcGxlQGdtYWlsLmNvbSIsInJvbGUiOiJzaW1wbGVVc2VyIiwiZ3JvdXBzaWQiOiIwIiwiaHR0cDovL3NjaGVtYXMueG1sc29hcC5vcmcvd3MvMjAwNS8wNS9pZGVudGl0eS9jbGFpbXMvc2lkIjoiOCIsIm5iZiI6MTYzMjE1NjgxMSwiZXhwIjoxNjMyMjAwMDExLCJpYXQiOjE2MzIxNTY4MTF9.8POGutTvbJ7aeOTQM3qFdRHOBakeuXksPoDwXqAlr38',
      email,
      firstName: 'Epameinondas',
      lastName: 'Theodoropoulos',
      phone: null,
      image: USER_IMAGE,
      type: UserEnum.ADMIN_USER,
      rememberMe: true,
      address: null,
      emailVerified: true,
      subscription: SubscriptionEnum.BASIC,
    };
    return user;
  }

  static autoLogin(id: string): AuthResponseData {
    const user: AuthResponseData = {
      userId: 'ASDKcxdufjdsERTIfvm8345jvfDFV',
      token: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1bmlxdWVfbmFtZSI6InNpbXBsZSIsImVtYWlsIjoic2ltcGxlQGdtYWlsLmNvbSIsInJvbGUiOiJzaW1wbGVVc2VyIiwiZ3JvdXBzaWQiOiIwIiwiaHR0cDovL3NjaGVtYXMueG1sc29hcC5vcmcvd3MvMjAwNS8wNS9pZGVudGl0eS9jbGFpbXMvc2lkIjoiOCIsIm5iZiI6MTYzMjE1NjgxMSwiZXhwIjoxNjMyMjAwMDExLCJpYXQiOjE2MzIxNTY4MTF9.8POGutTvbJ7aeOTQM3qFdRHOBakeuXksPoDwXqAlr38',
      email: 'admin@admin.com',
      firstName: 'Epameinondas',
      lastName: 'Theodoropoulos',
      phone: null,
      image: USER_IMAGE,
      type: UserEnum.ADMIN_USER,
      rememberMe: true,
      address: null,
      emailVerified: true,
      subscription: SubscriptionEnum.BASIC,
    };

    return user;
  }
}


