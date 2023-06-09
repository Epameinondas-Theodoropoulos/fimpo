import { Application } from 'express';
import { environment } from '../../src/environments/environment';
import { SharedService } from '../services/SharedService';

export class SharedResource {
  static endPoints(server: Application): void {

    // server.get(environment.endpoints.shared.promptCategories, (req, res, next) => {
    //   const MusicCategories = SharedService.getMusicCategories();
    //   res.jsonp(MusicCategories);
    // });
  }
}
