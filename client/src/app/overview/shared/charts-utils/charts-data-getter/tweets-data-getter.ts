import { Observable, Subject } from "rxjs/Rx";

import { ConfigurationService } from "../../../../shared/configuration.service";
import { HttpRequestService } from "../../../../shared/http-request.service";
import { RequestForm } from "../../../../common/request-form";
import { TweetModel } from "../../../common/tweets/tweet-model";

export class TweetsDataGetter {

  constructor(private httpRequestService: HttpRequestService, private configurationService: ConfigurationService) { }

  private getRequest(limit: number, offet: number = 0): RequestForm {
    const mustParams: Map<string, string[]> = new Map<string, string[]>();
    mustParams.set("limit", [limit.toString()]);
    mustParams.set("offset", [offet.toString()]);
    return new RequestForm("/api/tweets/", mustParams);
  }

  public getRawData(): Promise<TweetModel[]> {
    return Promise.resolve(this.httpRequestService.getRequestData(this.getRequest(1))
      .then((answer) => {
        const discover = JSON.parse(answer);
        let totalLeft = <number>discover["total"];
        let offset: number = 0;

        const requestDone = new Subject<number>();
        let countRequest: number = 0;
        let toBeReturned: TweetModel[] = new Array<TweetModel>();
        const totalRequest: number = Math.ceil(totalLeft / this.configurationService.chartConf.SUB_REQUEST_LIMIT);
        const finalSignal: Promise<Number> = requestDone
          .asObservable()
          .filter((next) => {
            if (next === totalRequest) {
              return true;
            }
          })
          .first()
          .toPromise();
        while (totalLeft > this.configurationService.chartConf.SUB_REQUEST_LIMIT) {
          this.httpRequestService.getRequestData(this.getRequest(this.configurationService.chartConf.SUB_REQUEST_LIMIT, offset))
            .then((answer1) => {
              const result = JSON.parse(answer1);
              toBeReturned = toBeReturned.concat(result["results"] as TweetModel[]);
              requestDone.next(++countRequest);
            });
          offset += this.configurationService.chartConf.SUB_REQUEST_LIMIT;
          totalLeft -= this.configurationService.chartConf.SUB_REQUEST_LIMIT;
        }
        this.httpRequestService.getRequestData(this.getRequest(totalLeft, offset))
          .then((answer1) => {
            const result = JSON.parse(answer1);
            toBeReturned = toBeReturned.concat(result["results"] as TweetModel[]);
            requestDone.next(++countRequest);
          });
        return finalSignal
          .then((signal) => toBeReturned);

      })
    );
  }
}
