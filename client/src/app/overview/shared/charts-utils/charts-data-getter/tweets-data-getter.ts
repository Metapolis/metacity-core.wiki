import { Observable, Subject } from "rxjs/Rx";

import { ConfigurationService } from "../../../../shared/configuration.service";
import { HttpRequestService } from "../../../../shared/http-request.service";
import { RequestForm } from "../../../../common/request-form";
import { TweetModel } from "../../../common/tweets/tweet-model";
import { TimePeriod } from "../../../../common/date/time-period";
import { ApiDataGetter } from "../../../../common/api-data-getter";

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

    // launch the apirequester with our settings
    const apiRequester: ApiDataGetter = new ApiDataGetter(
      this.httpRequestService,
      this.configurationService.chartConf.ELASTIC_LIMIT,
      this.configurationService.chartConf.SUB_REQUEST_LIMIT,
      {
        requestFormGenerator : this.getRequest,
        filterSpliter : (timePeriodToSplit: TimePeriod) => {
          if (typeof timePeriodToSplit === "undefined") {
            // In case there is no time period defined then create new one from configuration to now
            timePeriodToSplit = new TimePeriod(new Date(this.configurationService.chartConf.BEGIN_OF_TIMES_TWEETS), new Date());
          }
          return timePeriodToSplit.splitPeriod();
        }
      });

    return apiRequester.getDataAsPromise<TimePeriod, TweetModel>(timePeriod);

  }
}
