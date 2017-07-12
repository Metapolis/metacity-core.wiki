import { Injectable, ReflectiveInjector } from "@angular/core";
import { BaseRequestOptions, ConnectionBackend, Http, RequestOptions } from "@angular/http";
import { Response, ResponseOptions } from "@angular/http";
import "rxjs/add/operator/toPromise";

import { RequestForm } from "../common/request-form";
import { ConfigurationService } from "./configuration.service";

@Injectable()
export class HttpRequestService {
  private serverAddress: string;
  private serverPort: number;

  constructor(private http: Http, private config: ConfigurationService) {
    this.setServerPort(this.config.dataServerConf.SERVER_PORT);
    this.setServerAddress(this.config.dataServerConf.SERVER_ADRESS);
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
      throw new Error("Bad response from server");
    }
    return answer.text().toString();
  }

  public forgeURL(requestForm: RequestForm): string {
    let url: string = "/api/" + requestForm.path + "?";
    let first: boolean = true;
    for (const entry of requestForm.params) {
      if (!first) {
        url += "&";
      }
      url += entry["key"] + "=" + entry["value"];
      first = false;
    }
    return url;
  }

  public getRequestData(requestForm: RequestForm): Promise<string> {
    return this.sendRequest(this.forgeURL(requestForm));
  }
  private handleError(error: any): Promise<any> {
    return Promise.reject(error.message || error);
  }
}
