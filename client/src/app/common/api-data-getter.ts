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

  public setRequestFormGenerator(simpleGetter: <T>(limit: number, offset: number, filter: T) => RequestForm) {
    this.simpleGetter = simpleGetter;
  }

  public setFilterSpliter(filterSpliter: <T>(filter: T) => T[]) {
    this.filterSpliter = filterSpliter;
  }

  public getDataAsPromise<T, G>(filter?: T): Promise<G[]> {
    console.log("############## TEST#####################");
    let data: G[] = [];
    let countRequest: number = 0;
    let requestToBeDone: number = 0;
    const requestToBeDoneUpdater: Subject<number> = new Subject<number>();
    const resultGetter: Subject<G[]> = new Subject<G[]>();
    const requestDone = new Subject<number>(); // communication pipe to see if the number request done match the total requests expected
    this.requests<T, G>(filter, resultGetter, requestToBeDoneUpdater);
    requestToBeDoneUpdater
      .asObservable()
      .subscribe((add) => {
        requestToBeDone += add;
      });
    resultGetter
      .asObservable()
      .subscribe((result: G[]) => {
        data = data.concat(result);
        requestDone.next(++countRequest);
      });
    const finalSignal: Promise<number> = requestDone
      .asObservable() // need to transform Subject into observable to watch it
      .filter((next) => {
        console.log("requestDone : " + next + " Request to be done : " + requestToBeDone);
        return next === requestToBeDone;
      }) // will return only the case when all the requests are done
      .first() // Take the first and only result (see filter)
      .toPromise(); // transform it into a promise

    // wait for the signal to come before return the data
    return finalSignal
      .then((signal) => {
        console.log(data);
        return data;
      });
  }

  private requests<T, G>(filter: T, result: Subject<G[]>, requestToBeDone?: Subject<number>): Promise<void> {
    console.log("in requests");
    // This request will ask for the number of results and then download it
    this.httpRequestService.getRequestData(this.simpleGetter(1, 0, filter))
      .then((answerCountRequest: string) => {
        let totalLeft = <number>JSON.parse(answerCountRequest)["total"]; // Get total result available for this request
        // no result return empty list
        if (totalLeft === 0) {
          requestToBeDone.next(1);
          result.next([]);
          return;
        }
        const limitList: number[] = [];
        /**
         * watch request done and check if number of request done match total requests expected
         * @return {Promise<number>} Return final number of request done
         */

        // In case we are over elastic limit and need to redefine the filters
        if (totalLeft > this.elasticLimit) {
          // The total request is now the number of sub-request we plan to do
          // Let's launch the requests
          for (const splitedPeriod of this.filterSpliter(filter)) {
            this.requests<T, G>(splitedPeriod, result, requestToBeDone);
          }
        } else {
          requestToBeDone.next(Math.ceil(totalLeft / this.subRequestLimit)); // Count the number of request needed to gather the data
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
                console.log("request sent");
                result.next(JSON.parse(answerDataRequest)["results"] as G[]);
                // Inform that this request ended
              });
            offset = limit; // Update offset for next iteration
          }
        }

      });
    return;
  }
}
