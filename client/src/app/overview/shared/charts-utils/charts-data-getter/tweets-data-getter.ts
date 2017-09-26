import { Observable, Subject } from "rxjs/Rx";

import { ConfigurationService } from "../../../../shared/configuration.service";
import { HttpRequestService } from "../../../../shared/http-request.service";
import { RequestForm } from "../../../../common/request-form";
import { TweetModel } from "../../../common/tweets/tweet-model";
import { TimePeriod } from "../../../../common/date/time-period";
import { ApiDataGetter } from "../../../../common/api-data-getter";
import { ApiDataGetterDelegateInterface } from "../../../../common/api-data-getter-delegates-interface";
import { ChartDataGetterInterface } from "../charts-data-getter-interface";

export class TweetsDataGetter implements ApiDataGetterDelegateInterface, ChartDataGetterInterface {

  // Setted for the interface. this configurationservice is already there because it's a service
  public subRequestLimit: number = this.configurationService.chartConf.SUB_REQUEST_LIMIT;
  public elasticLimit: number = this.configurationService.chartConf.ELASTIC_LIMIT;

  constructor(public httpRequestService: HttpRequestService, private configurationService: ConfigurationService) { }

  /**
   * Create a request for the apiRequester
   * @param  {number}      limit      limit
   * @param  {number   =          0}           offset offset starting at 0 of course
   * @param  {TimePeriod}  timePeriod Optional, the filter we need
   * @return {RequestForm}            The formular for the httpRequestService
   */
  public requestFormGenerator(limit: number, offset: number = 0, timePeriod?: TimePeriod): RequestForm {
    const mustParams: Map<string, string[]> = new Map<string, string[]>();
    mustParams.set("limit", [limit.toString()]);
    mustParams.set("offset", [offset.toString()]);
    if (typeof (timePeriod) !== "undefined") {
      mustParams.set("dates", [timePeriod.toUrlString()]);
    }
    return new RequestForm("/api/tweets/", mustParams);
  }

  /**
   * Oh, it's uggly but sorry honey with a normal declaration the begin of times will not go inside. It seem also legit : https://stackoverflow.com/questions/16157839/typescript-this-inside-a-class-method
   * @param  {TimePeriod} timePeriodToSplit the time period which will be splited in two
   * @return {TimePeriod[]}                                       lit of the two times periods splited
   */
  public filterSpliter: (filter: TimePeriod) => TimePeriod[] = (timePeriodToSplit: TimePeriod): TimePeriod[] => {
    if (typeof timePeriodToSplit === "undefined") {
      // In case there is no time period defined then create new one from configuration to now
      timePeriodToSplit = new TimePeriod(new Date(this.configurationService.chartConf.BEGIN_OF_TIMES_TWEETS), new Date());
    }
    return timePeriodToSplit.splitPeriod();
  }

  /**
   * Download data from the API
   * @return {Promise<TweetModel[]>} A list of tweet model
   */
  public getRawData(timePeriod?: TimePeriod): Promise<TweetModel[]> {
    // TODO : Error management if input is not what expected (did not work, send an error msg)

    // launch the apirequester with our settings
    const apiRequester: ApiDataGetter = new ApiDataGetter(this);

    return apiRequester.getDataAsPromise<TimePeriod, TweetModel>(timePeriod);
  }

  // set how we need to filter the time period
  public setFilter(filter: TimePeriod) { }

  // will welcome a switch/case with needed data as a ennum of possible data
  public getChartData(neededData: void) { }
}
