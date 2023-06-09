export const APP_CONFIG = {
  production: false,
  environment: 'LOCAL'
};


export const environment = {
  production: false,
  firebaseConfig: {
    apiKey: 'AIzaSyBA1EhjF7lJUh8Wbdur-4B4otBlDqIGWI8',
    authDomain: 'fimpo-mvp.firebaseapp.com',
    projectId: 'fimpo-mvp',
    storageBucket: 'fimpo-mvp.appspot.com',
    messagingSenderId: '35379459893',
    appId: '1:35379459893:web:7b5f834076c20c90c33e7c',
    measurementId: 'G-0J8YYPMMEY'
  },
  defaultRows: 10,
  defaultMaxRows: 25,
  defaultMinRows: 5,
  defaultFirstPage: 0,
  mapsKey: 'AIzaSyASFCvxQARnlzrlO_8a5McYWbxhrwSFLmg',
  // domain: 'https://reserve-admin-backend.herokuapp.com/rest/api',
  domain: '/rest/api', //for mock-server,
  authFirebase: 'https://identitytoolkit.googleapis.com/v1/accounts:',
  firebaseUrl: 'https://fimpo-mvp-default-rtdb.firebaseio.com',
  primeColor: '#694dcf',
  defaultLanguage: 'en',
  languages: [
    {
      code: 'en',
      name: 'EN',
    },
    {
      code: 'el',
      name: 'GR',
    }
  ],
  endpoints: {
    admin: {
      errorReports: '/admin/errorReports',
      errorReport: '/admin/errorReport',
    },
    auth: {
      login: '/auth/login',
      register: '/auth/register',
      logout: '/auth/logout',
      autologin: '/auth/autologin'
    },
  }
};
