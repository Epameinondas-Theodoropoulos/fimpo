import { Application } from 'express';
import { environment } from '../../src/environments/environment';
import { AuthService } from '../services/AuthService';



export class AuthResource {
  static endPoints(server: Application): void {

    server.post(environment.endpoints.auth.login, (req, res, next) => {
      const email: string = req.body.email as string;
      const password: string = req.body.password as string;
      const login = AuthService.login(email, password);
      res.jsonp(login);
    });

    server.post(environment.endpoints.auth.autologin, (req, res, next) => {
      const id: string = req.body.id as string;
      const autologin = AuthService.autoLogin(id);
      res.jsonp(autologin);
    });

  }
}
