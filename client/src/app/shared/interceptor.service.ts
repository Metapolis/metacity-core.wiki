import { Injectable } from "@angular/core";
import { Http } from "@angular/http";
import { HttpEvent, HttpRequest, HttpHandler, HttpInterceptor } from "@angular/common/http";

import { Observable } from "rxjs/Observable";

@Injectable()
/**
 * [constructor description]
 * @return {[type]} [description]
 */
export class InterceptorService implements HttpInterceptor {

  constructor() { }

  /**
   * [refreshToken description]
   * @return {[type]} [description]
   */
  public refreshToken() {

  }

  /**
   * [intercept description]
   * @return {Observable} [description]
   */
  public intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    const transformedReq = req.clone({
      headers: req.headers.set("Authorization", "Bearer " + "jwttoken")
    });
    return next.handle(transformedReq);
  }

}
