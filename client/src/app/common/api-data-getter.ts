import { Observable, Subject } from "rxjs/Rx";

import { HttpRequestService } from "../shared/http-request.service";
import { RequestForm } from "./request-form";
import { TweetModel } from "../overview/common/tweets/tweet-model";
import { TimePeriod } from "./date/time-period";
import { ApiDataGetterDelegateInterface } from "./api-data-getter-delegates-interface";

export class ApiDataGetter {
  private elasticLimit: number; // threshold beyong we need to re-split the filters
  private subRequestLimit: number; // threshold beyong we need to have a limit/offset
  private requestFormGenerator: <T>(limit: number, offset: number, filter: T) => RequestForm; // Function to generate a RequestForm
  private filterSpliter: <T>(filter: T) => T[]; // Function to Split the filter in several smaller pieces

  /**
   * Start a new API data getter which will gather your data for you
   * @param  {HttpRequestService}             httpRequestService The service to do your requests
   * @param  {number}                         elasticLimit              Elastic search limit
   * @param  {number}                         subRequestLimit           Sub request limit
   * @param  {ApiDataGetterDelegateInterface} delegates                 the two functions needed to do the right request
   */
  constructor(
    private httpRequestService: HttpRequestService, elasticLimit: number, subRequestLimit: number, delegates: ApiDataGetterDelegateInterface) {
    // set parameters, explicit.
    this.elasticLimit = elasticLimit;
    this.subRequestLimit = subRequestLimit;
    this.setRequestFormGenerator(delegates);
    this.setFilterSpliter(delegates);
  }

  /**
   * Set the requestFormGenerator function from delegates. It could be deleted later if we use delegate directly
   * @param  {ApiDataGetterDelegateInterface} delegate the delegate
   */
  private setRequestFormGenerator(delegate: ApiDataGetterDelegateInterface): void {
    this.requestFormGenerator = delegate.requestFormGenerator;
  }

  /**
   * Set the filterSpliter function from delegates. It could be deleted later if we use delegate directly
   * @param {ApiDataGetterDelegateInterface} delegate [description]
   */
  private setFilterSpliter(delegate: ApiDataGetterDelegateInterface): void {
    this.filterSpliter = delegate.filterSpliter;
  }

  /**
   * Retrive the data from the server and serve them into a promise
   * @param {T}       filter  The filters you want to apply, you chosse the type at call
   * @return {G}      List of single data. You choose the type at call
   */
  public getDataAsPromise<T, G>(filter?: T): Promise<G[]> {
    let dataToBeReturned: G[] = [];
    let countRequestReceived: number = 0;
    let countRequestToBeDone: number = 1; // at least one request (the first)
    const requestToBeDoneUpdater: Subject<number> = new Subject<number>(); // Will observe if new request needed and update the count
    const resultGetter: Subject<G[]> = new Subject<G[]>(); // Get each result of the requestes which ended

    // Start observing if new request are needed and add it to the count
    requestToBeDoneUpdater
      .asObservable()
      .subscribe((add) => countRequestToBeDone += add);

    // For each ended request
    const final: Promise<G[]> = resultGetter
      .asObservable()
      .filter((result: G[]) => {
        // add the result to the dataToBeReturned
        dataToBeReturned = dataToBeReturned.concat(result);
        // check if it was the last request, if yes resolve the promise
        countRequestReceived += 1;
        return countRequestReceived === countRequestToBeDone;
      })
      .first()
      .toPromise();

    // Launch the request
    this.requests<T, G>(filter, resultGetter, requestToBeDoneUpdater);

    // Once the last request ended return all the data
    return final
      .then(() => dataToBeReturned);
  }

  /**
   * Request the data for real to the server
   * @param  {T} filter The filter we want to apply to the request
   * @param  {Subject<G[]>} result the subject containing the results for each request done
   * @param  {Subject<number>} requestToBeDone Optional, update the number of request needed (ie. the number of result which should comeback)
   */
  private requests<T, G>(filter: T, result: Subject<G[]>, requestToBeDone?: Subject<number>): Promise<void> {
    // We begin by requesting the first batch of data possible to the subRequestLimit and see what should we do next
    this.httpRequestService.getRequestData(this.requestFormGenerator(this.subRequestLimit, 0, filter))
      .then((answerFirstRequest: string) => {
        // Get total result available for this request
        let totalLeft = <number>JSON.parse(answerFirstRequest)["total"];

        // no result, return empty list
        if (totalLeft === 0) {
          result.next([]);
        } else

          // In case we are over elastic limit, need to redefine the filters and start all over again
          if (totalLeft > this.elasticLimit) {
            // We alredy know that will need as much request as the number of split minus this request which is aborded and will never end
            requestToBeDone.next(this.filterSpliter(filter).length - 1);
            // Launch the new requests with splited filters
            for (const splitedFilter of this.filterSpliter(filter)) {
              this.requests<T, G>(splitedFilter, result, requestToBeDone);
            }
          } else {

            // In case we doesn't need to split then deal with the first batch of data and gather the others if needed
            totalLeft -= this.subRequestLimit; // Remove the first batch of the total results available

            if (totalLeft > 0) { // we need to get at least one batch of data
              // Count the number of request needed to gather the data
              requestToBeDone.next(Math.ceil(totalLeft / this.subRequestLimit));
              // store the differents limit needed for the requests
              const limitList: number[] = [];
              // Gather the limits equal to the sub request threshold
              while (totalLeft > this.subRequestLimit) {
                limitList.push(this.subRequestLimit);
                totalLeft -= this.subRequestLimit;
              }
              // ad the rest bellow the sub request threshold
              limitList.push(totalLeft);
              // Start offset after first batch
              let offset: number = this.subRequestLimit;
              // Store the first batch of data we got first
              result.next(JSON.parse(answerFirstRequest)["results"] as G[]);
              // take all the limit and send the request with it for the rest of the data
              for (const limit of limitList) {
                // launch request
                this.httpRequestService.getRequestData(this.requestFormGenerator(limit, offset, filter))
                  .then((answerDataRequest) => result.next(JSON.parse(answerDataRequest)["results"] as G[]));
                offset = limit; // Update offset for next iteration
              }
            } else {
              // if the first batch was the right one then, just store the data
              result.next(JSON.parse(answerFirstRequest)["results"] as G[]);
            }
          }

      });
    return;
  }
}
