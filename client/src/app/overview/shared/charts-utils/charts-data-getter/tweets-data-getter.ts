import { HttpRequestService } from "../../../../shared/http-request.service";
import { RequestForm } from "../../../../common/request-form";
import { TweetModel } from "../../../common/tweets/tweet-model";

export class TweetsDataGetter {

  constructor(private httpRequestService: HttpRequestService) { }

  private getRequest(limit: number): RequestForm {
    const mustParams: Map<string, string[]> = new Map<string, string[]>();
    mustParams.set("limit", [limit.toString()]);
    mustParams.set("offset", ["0"]);
    return new RequestForm("/api/tweets/", mustParams);
  }

  public getRawData(): Promise<TweetModel[]> {
    return Promise.resolve(this.httpRequestService.getRequestData(this.getRequest(1))
      .then((answer) => {
        const discover = JSON.parse(answer);
        return this.httpRequestService.getRequestData(this.getRequest(discover["total"]))
          .then((answer1) => {
            const result = JSON.parse(answer1);
            return result["results"] as TweetModel[];
          });
      }));
  };
}
