import { Observable, Subject } from "rxjs/Rx";

import { ConfigurationService } from "../../../../shared/configuration.service";
import { HttpRequestService } from "../../../../shared/http-request.service";
import { RequestForm } from "../../../../common/request-form";
import { TweetModel } from "../../../common/tweets/tweet-model";

export class TweetsDataGetter {

  constructor(private httpRequestService: HttpRequestService, private configurationService: ConfigurationService) { }

  private getRequest(limit: number, offset: number = 0): RequestForm {
    const mustParams: Map<string, string[]> = new Map<string, string[]>();
    mustParams.set("limit", [limit.toString()]);
    mustParams.set("offset", [offset.toString()]);
    return new RequestForm("/api/tweets/", mustParams);
  }

  /**
   * Download data from the API
   * @return {Promise<TweetModel[]>} A list of tweet model
   */
  public getRawData(): Promise<TweetModel[]> {
    // This request will ask for the number of results and then download it
    return Promise.resolve(this.httpRequestService.getRequestData(this.getRequest(1))
      .then((answer) => {
        const discover = JSON.parse(answer); // Parse the answer from the server into a JSON
        let totalLeft = <number>discover["total"]; // Get total result available for this request
        let offset: number = 0;

        const requestDone = new Subject<number>(); // communication pipe to see if the number request done match the total requests expected
        let countRequest: number = 0; // Count finished requests
        let toBeReturned: TweetModel[] = [];
        const totalRequest: number = Math.ceil(totalLeft / this.configurationService.chartConf.SUB_REQUEST_LIMIT); // Count the number of request needed to gather the data
        /**
         * watch request done and check if number of request done match total requests expected
         * @return {Promise<number>} Return final number of request done
         */
        const finalSignal: Promise<number> = requestDone
          .asObservable() // need to transform Subject into observable to watch it
          .filter((next) => next === totalRequest) // will return only the case when all the requests are done
          .first() // Take the first and only result (see filter)
          .toPromise(); // transform it into a promise

        // split into several limited request and proced data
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
