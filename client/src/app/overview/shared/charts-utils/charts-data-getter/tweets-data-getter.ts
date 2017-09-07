import { Observable, Subject } from "rxjs/Rx";

import { ConfigurationService } from "../../../../shared/configuration.service";
import { HttpRequestService } from "../../../../shared/http-request.service";
import { RequestForm } from "../../../../common/request-form";
import { TweetModel } from "../../../common/tweets/tweet-model";
import { TimePeriod } from "../../../../common/date/time-period";

export class TweetsDataGetter {

  constructor(private httpRequestService: HttpRequestService, private configurationService: ConfigurationService) { }

  private getRequest(limit: number, offset: number = 0, timePeriod?: TimePeriod): RequestForm {
    const mustParams: Map<string, string[]> = new Map<string, string[]>();
    mustParams.set("limit", [limit.toString()]);
    mustParams.set("offset", [offset.toString()]);
    if (typeof (timePeriod) !== "undefined") {
      mustParams.set("dates", [timePeriod.toUrlString()]);
    }
    return new RequestForm("/api/tweets/", mustParams);
  }

  /**
   * Download data from the API
   * @return {Promise<TweetModel[]>} A list of tweet model
   */
  public getRawData(timePeriod?: TimePeriod): Promise<TweetModel[]> {
    // TODO : Error management if input is not what expected (did not work, send an error msg)
    // TODO : Duplication /Factorisation

    // This request will ask for the number of results and then download it
    return Promise.resolve(this.httpRequestService.getRequestData(this.getRequest(1, 0, timePeriod))
      .then((answerCountRequest: string) => {
        let totalLeft = <number>JSON.parse(answerCountRequest)["total"]; // Get total result available for this request
        // no result return empty list
        if (totalLeft === 0) {
          return [];
        }
        const limitList: number[] = [];
        let countRequest: number = 0; // Count finished requests
        const requestDone = new Subject<number>(); // communication pipe to see if the number request done match the total requests expected
        let toBeReturned: TweetModel[] = [];
        let totalRequest: number = Math.ceil(totalLeft / this.configurationService.chartConf.SUB_REQUEST_LIMIT); // Count the number of request needed to gather the data
        /**
         * watch request done and check if number of request done match total requests expected
         * @return {Promise<number>} Return final number of request done
         */
        const finalSignal: Promise<number> = requestDone
          .asObservable() // need to transform Subject into observable to watch it
          .filter((next) => next === totalRequest) // will return only the case when all the requests are done
          .first() // Take the first and only result (see filter)
          .toPromise(); // transform it into a promise

        // In case we are over elastic limit and need to redefine the filters
        if (totalLeft > this.configurationService.chartConf.ELASTIC_LIMIT) {
          if (typeof timePeriod === "undefined") {
            // In case there is no time period defined then create new one from configuration to now
            timePeriod = new TimePeriod(new Date(this.configurationService.chartConf.BEGIN_OF_TIMES_TWEETS), new Date());
          }
          // The total request is now the number of sub-request we plan to do
          totalRequest = timePeriod.splitPeriod().length;
          // Let's launch the requests
          for (const splitedPeriod of timePeriod.splitPeriod()) {
            this.getRawData(splitedPeriod)
              .then((answerDataRequest) => {
                // Get the data and sotre it
                toBeReturned = toBeReturned.concat(answerDataRequest);
                // Inform that this request ended
                requestDone.next(++countRequest);
              }
              );
          }
          return finalSignal
            .then((signal) => toBeReturned);
        }
        // store the differents limit needed for the requests
        while (totalLeft > this.configurationService.chartConf.SUB_REQUEST_LIMIT) {
          limitList.push(this.configurationService.chartConf.SUB_REQUEST_LIMIT);
          totalLeft -= this.configurationService.chartConf.SUB_REQUEST_LIMIT;
        }
        limitList.push(totalLeft);
        let offset: number = 0;
        // take all the limit and send the request with it
        for (const limit of limitList) {
          // launch request
          this.httpRequestService.getRequestData(this.getRequest(limit, offset, timePeriod))
            .then((answerDataRequest) => {
              // transform the result part of the answer into TweetModel
              toBeReturned = toBeReturned.concat(JSON.parse(answerDataRequest)["results"] as TweetModel[]);
              // Inform that this request ended
              requestDone.next(++countRequest);
            });
          offset = limit; // Update offset for next iteration
        }

        // wait for the signal to come before return the data
        return finalSignal
          .then((signal) => toBeReturned);

      })
    );
  }
}
