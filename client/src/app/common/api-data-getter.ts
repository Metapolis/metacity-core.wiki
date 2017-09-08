import { Observable, Subject } from "rxjs/Rx";

import { HttpRequestService } from "../shared/http-request.service";
import { RequestForm } from "./request-form";
import { TweetModel } from "../overview/common/tweets/tweet-model";
import { TimePeriod } from "./date/time-period";

export class ApiDataGetter {
  private elasticLimit: number;
  private subRequestLimit: number;
  private simpleGetter: <T>(limit: number, offset: number, filter: T) => RequestForm;
  private filterSpliter: <T>(filter: T) => T[];

  constructor(private httpRequestService: HttpRequestService, elasticLimit: number, subRequestLimit: number) {
    this.elasticLimit = elasticLimit;
    this.subRequestLimit = subRequestLimit;
  }

  public setRequestFormGenerator(simpleGetter: <T>(limit: number, offset: number, filter: T) => RequestForm ) {
    this.simpleGetter = simpleGetter;
  }

  public setFilterSpliter(filterSpliter: <T>(filter: T) => T[]) {
    this.filterSpliter = filterSpliter;
  }

  public getDataAsPromise<T, G>(filter: T): Promise<G[]> {
    // This request will ask for the number of results and then download it
    return Promise.resolve(this.httpRequestService.getRequestData(this.simpleGetter(1, 0, filter))
      .then((answerCountRequest: string) => {
        let totalLeft = <number>JSON.parse(answerCountRequest)["total"]; // Get total result available for this request
        // no result return empty list
        if (totalLeft === 0) {
          return [];
        }
        const limitList: number[] = [];
        let countRequest: number = 0; // Count finished requests
        const requestDone = new Subject<number>(); // communication pipe to see if the number request done match the total requests expected
        let toBeReturned: G[] = [];
        let totalRequest: number = Math.ceil(totalLeft / this.subRequestLimit); // Count the number of request needed to gather the data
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
        if (totalLeft > this.elasticLimit) {
          // The total request is now the number of sub-request we plan to do
          totalRequest = this.filterSpliter(filter).length;
          // Let's launch the requests
          for (const splitedPeriod of this.filterSpliter(filter)) {
            this.getDataAsPromise<T, G>(splitedPeriod)
              .then((answerDataRequest: G[]) => {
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
        while (totalLeft > this.subRequestLimit) {
          limitList.push(this.subRequestLimit);
          totalLeft -= this.subRequestLimit;
        }
        limitList.push(totalLeft);
        let offset: number = 0;
        // take all the limit and send the request with it
        for (const limit of limitList) {
          // launch request
          this.httpRequestService.getRequestData(this.simpleGetter(limit, offset, filter))
            .then((answerDataRequest) => {
              // transform the result part of the answer into TweetModel
              toBeReturned = toBeReturned.concat(JSON.parse(answerDataRequest)["results"] as G[]);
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
