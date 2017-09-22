import { Injectable, ReflectiveInjector } from "@angular/core";
import { BaseRequestOptions, ConnectionBackend, Http, RequestOptions } from "@angular/http";
import { Response, ResponseOptions } from "@angular/http";
import "rxjs/add/operator/toPromise";

import { RequestForm } from "../common/request-form";

/**
 * TODO To be commented
 */
@Injectable()
export class HttpRequestService {
  private serverAddress: string;
  private serverPort: number;

  constructor(private http: Http) {
    const devPort: number = 3000;
    const devAdress: string = "http://localhost";
    this.setServerPort(devPort);
    this.setServerAddress(devAdress);
  }

  public setServerAddress(serverAddress: string) {
    this.serverAddress = serverAddress;
  }

  public getServerAddress(): Promise<string> {
    return Promise.resolve(this.serverAddress);
  }

  public setServerPort(serverPort: number) {
    this.serverPort = serverPort;
  }

  public getServerPort(): Promise<number> {
    return Promise.resolve(this.serverPort);
  }

  public sendRequest(request: string): Promise<string> {
    return this.http.get(this.serverAddress + ":" + this.serverPort + request)
      .toPromise()
      .then((answer: Response) => this.extractAnswer(answer))
      .catch((e) => this.handleError(e));
  }

  private extractAnswer(answer: Response): string {
    const max200 = 299;
    const min200 = 200;
    if (typeof (answer.status) === "number" && (answer.status > max200 || answer.status < min200)) {
      throw new Error("404");
    }
    return answer.text().toString();
  }

  public forgeURL(requestForm: RequestForm): string {
    let url: string = "/api/" + requestForm.path + "?";
    let isFirstParameter: boolean = true;
    let availablesParameters: number = requestForm.mustParams.size + requestForm.shouldParams.size;
    let parameterList: Map<string, string[]> = requestForm.mustParams;
    let isShould = false;

    // Will loop in both must and should parameter list to print all the arguments
    while (availablesParameters > 0) {
      // loop in a list of parameters first with must then should
      for (const [key, value] of parameterList.entries()) {
        // remove an argument first (to leave the loop)
        availablesParameters--;
        // Add "&" between parameters only if it is not the first of the URL
        if (!isFirstParameter) {
          url += "&";
        }
        // prepare the final arguments to be returned
        let args: string = "";
        let isFirstArg: boolean = true;
        // store the arguments to be printed (may be only must or must and should)
        let argumentsLists: string[][];
        // in case we have should parameter
        let isConcatenateShould: boolean = false;
        // Check if we have should parameter and we are not already working on it
        if (requestForm.shouldParams.has(key) && !isShould) {
          // then remove this parameter for the while
          availablesParameters--;
          // store the list of parameter to be printed
          argumentsLists = [value, requestForm.shouldParams.get(key)];
          // remove the parameter of the should to not print it again later on.
          requestForm.shouldParams.delete(key);
        } else {
          // else we have only must value to store
          argumentsLists = [value];
        }
        // let's print the arguments !
        for (const argumentsList of argumentsLists) {
          // loop in arguments to concatenate it
          for (const argument of argumentsList) {
            // no comma for the first argument of course
            if (!isFirstArg) {
              args += ",";
            } else {
              // in case it is should parameters then add the ";"
              if (isShould || isConcatenateShould) {
                args += ";";
              }
            }
            args += argument;
            isFirstArg = false;
          }
          // in case we have should as the first arg, the ";" has to be seted up
          isFirstArg = true;
          isConcatenateShould = true;
        }
        url += key + "=" + args;
        isFirstParameter = false;
      }
      // after must we set should
      parameterList = requestForm.shouldParams;
      // because it is should we can set should to true
      isShould = true;
    }
    return url;
  }

  public getRequestData(requestForm: RequestForm): Promise<string> {
    return this.sendRequest(this.forgeURL(requestForm));
  }

  private handleError(error: any): Promise<any> {
    return Promise.reject(error.message || error);
  }

  /**
   * Service to send HTTP post request
   *
   * @param {RequestForm} requestForm form used to create the object
   *
   * @returns {Promise<string>} id of the created object
   */
  public postRequest(requestForm: RequestForm): Promise<string> {
    // this loop is used to be able to use stringify on Map object
    const output: Object = Object.create(null);
    for (const [key, value] of requestForm.mustParams) {
      if (value.length > 1) {
        output[key] = value;
      } else {
        output[key] = value[0];
      }
    }
    console.log(JSON.stringify(output));
    return this.http.post(this.forgeURL(new RequestForm(requestForm.path, new Map<string, string[]>())), JSON.stringify(output))
    .toPromise()
    .then((answer: Response) => this.extractAnswer(answer))
    .catch((e) => this.handleError(e));
  }
}
