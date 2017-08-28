import { Injectable } from "@angular/core";

import { HttpRequestService} from "./http-request.service";

/**
 * [Injectable description]
 * @return {[type]} [description]
 */
@Injectable()
export class AuthenticationService {
  /**
   * Communication with MetaCity API server
   * @return {HttpRequestService}                     [description]
   */
  private httpRequestService: HttpRequestService;

  constructor(httpRequestService: HttpRequestService) {
    this.httpRequestService = httpRequestService;
  }
}
