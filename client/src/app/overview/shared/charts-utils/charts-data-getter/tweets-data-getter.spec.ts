import { TestBed, fakeAsync, tick } from "@angular/core/testing";
import * as TypeMoq from "typemoq";

import { TweetsDataGetter } from "./tweets-data-getter";
import { ConfigurationService } from "../../../../shared/configuration.service";
import { HttpRequestService } from "../../../../shared/http-request.service";
import { RequestForm } from "../../../../common/request-form";
import { TweetModel } from "../../../common/tweets/tweet-model";
import { TimePeriod } from "../../../../common/date/time-period";

describe("Chart data getter for Tweets", () => {
  let tweetDataGetter: TweetsDataGetter;
  let configurationService: ConfigurationService;

  // mockResponse declaration

  const mockResponseLimit1Total5: string = `{"total":5,"results":
  [
    {"id":"858509015580342968","type":"RT","category":"UNOFFICIAL","createdAt":"2017-05-29T17:24:35Z","feeling":0.81,"hashtags":["BGF","tbm","Bordeaux","Transformers"],
      "tags":[],"mentions":
      ["CaptainIncoming","SO_Bordeaux"],
      "pseudo":"Contributor","text":"RT @CaptainIncoming: Pendant ce temps là dans la belle ville de Bordeaux, France... #BGF #tbm #Bordeaux #Transformers  @SO_Bordeaux @Geek_F…"}
  ]}`;

  const mockResponseLimit5: string = `{"total":5,"results":
  [
    {"id":"858509015580342968","type":"RT","category":"UNOFFICIAL","createdAt":"2017-05-29T17:24:35Z","feeling":0.81,"hashtags":["BGF","tbm","Bordeaux","Transformers"],
      "tags":[],"mentions":
      ["CaptainIncoming","SO_Bordeaux"],
      "pseudo":"Contributor","text":"RT @CaptainIncoming: Pendant ce temps là dans la belle ville de Bordeaux, France... #BGF #tbm #Bordeaux #Transformers  @SO_Bordeaux @Geek_F…"},
    {"id":"090796233730522968","type":"RT","category":"UNOFFICIAL","createdAt":"2017-05-29T16:12:52Z","feeling":0.01,"hashtags":["BGF","tbm","Bordeaux","Transformers"],
      "tags":[],"mentions":
      ["CaptainIncoming","SO_Bordeaux"],
      "pseudo":"Contributor","text":"RT @CaptainIncoming: Pendant ce temps là dans la belle ville de Bordeaux, France... #BGF #tbm #Bordeaux #Transformers  @SO_Bordeaux @Geek_F…"},
    {"id":"710410527750281968","type":"RT","category":"UNOFFICIAL","createdAt":"2017-05-29T13:22:05Z",
      "feeling":0.66,"hashtags":["BGF","tbm","Bordeaux","Transformers"],
      "tags":[],"mentions":
      ["CaptainIncoming","SO_Bordeaux"],
      "pseudo":"Contributor","text":"RT @CaptainIncoming: Pendant ce temps là dans la belle ville de Bordeaux, France... #BGF #tbm #Bordeaux #Transformers  @SO_Bordeaux @Geek_F…"},
      {"id":"861531489144198868","type":"RT","category":"UNOFFICIAL","createdAt":"2017-05-28T18:07:17Z","feeling":0.29,"hashtags":["BGF","tbm","Bordeaux","Transformers"],
    "tags":[],"mentions":
      ["CaptainIncoming","SO_Bordeaux"],
      "pseudo":"Contributor","text":"RT @CaptainIncoming: Pendant ce temps là dans la belle ville de Bordeaux, France... #BGF #tbm #Bordeaux #Transformers  @SO_Bordeaux @Geek_F…"},
      {"id":"609971122802098868","type":"RT","category":"UNOFFICIAL","createdAt":"2017-05-28T18:02:23Z","feeling":0.15,"hashtags":["BGF","tbm","Bordeaux","Transformers"],
    "tags":[],"mentions":
      ["CaptainIncoming","SO_Bordeaux"],
      "pseudo":"Contributor","text":"RT @CaptainIncoming: Pendant ce temps là dans la belle ville de Bordeaux, France... #BGF #tbm #Bordeaux #Transformers  @SO_Bordeaux @Geek_F…"}]
  }`;

  const mockResponseLimit3Total5: string = `{"total":5,"results":
  [
    {"id":"858509015580342968","type":"RT","category":"UNOFFICIAL","createdAt":"2017-05-29T17:24:35Z","feeling":0.81,"hashtags":["BGF","tbm","Bordeaux","Transformers"],
      "tags":[],"mentions":
      ["CaptainIncoming","SO_Bordeaux"],
      "pseudo":"Contributor","text":"RT @CaptainIncoming: Pendant ce temps là dans la belle ville de Bordeaux, France... #BGF #tbm #Bordeaux #Transformers  @SO_Bordeaux @Geek_F…"},
    {"id":"090796233730522968","type":"RT","category":"UNOFFICIAL","createdAt":"2017-05-29T16:12:52Z","feeling":0.01,"hashtags":["BGF","tbm","Bordeaux","Transformers"],
      "tags":[],"mentions":
      ["CaptainIncoming","SO_Bordeaux"],
      "pseudo":"Contributor","text":"RT @CaptainIncoming: Pendant ce temps là dans la belle ville de Bordeaux, France... #BGF #tbm #Bordeaux #Transformers  @SO_Bordeaux @Geek_F…"},
    {"id":"710410527750281968","type":"RT","category":"UNOFFICIAL","createdAt":"2017-05-29T13:22:05Z",
      "feeling":0.66,"hashtags":["BGF","tbm","Bordeaux","Transformers"],
      "tags":[],"mentions":
      ["CaptainIncoming","SO_Bordeaux"],
      "pseudo":"Contributor","text":"RT @CaptainIncoming: Pendant ce temps là dans la belle ville de Bordeaux, France... #BGF #tbm #Bordeaux #Transformers  @SO_Bordeaux @Geek_F…"}]
    }`;

  const mockResponseLimit2Offset3Total5: string = `{"total":5,"results":
    [
        {"id":"861531489144198868","type":"RT","category":"UNOFFICIAL","createdAt":"2017-05-28T18:07:17Z","feeling":0.29,"hashtags":["BGF","tbm","Bordeaux","Transformers"],
      "tags":[],"mentions":
        ["CaptainIncoming","SO_Bordeaux"],
        "pseudo":"Contributor","text":"RT @CaptainIncoming: Pendant ce temps là dans la belle ville de Bordeaux, France... #BGF #tbm #Bordeaux #Transformers  @SO_Bordeaux @Geek_F…"},
        {"id":"609971122802098868","type":"RT","category":"UNOFFICIAL","createdAt":"2017-05-28T18:02:23Z","feeling":0.15,"hashtags":["BGF","tbm","Bordeaux","Transformers"],
      "tags":[],"mentions":
        ["CaptainIncoming","SO_Bordeaux"],
        "pseudo":"Contributor","text":"RT @CaptainIncoming: Pendant ce temps là dans la belle ville de Bordeaux, France... #BGF #tbm #Bordeaux #Transformers  @SO_Bordeaux @Geek_F…"}]
    }`;

  const mockResponseLimit1TimeFiltered: string = `{"total":3,"results":
      [
        {"id":"858509015580342968","type":"RT","category":"UNOFFICIAL","createdAt":"2017-05-29T17:24:35Z","feeling":0.81,"hashtags":["BGF","tbm","Bordeaux","Transformers"],
          "tags":[],"mentions":
          ["CaptainIncoming","SO_Bordeaux"],
          "pseudo":"Contributor","text":"RT @CaptainIncoming: Pendant ce temps là dans la belle ville de Bordeaux, France... #BGF #tbm #Bordeaux #Transformers  @SO_Bordeaux @Geek_F…"}
        ]}`;

  const mockResponseLimit3TimeFiltered: string = `{"total":3,"results":
    [
      {"id":"858509015580342968","type":"RT","category":"UNOFFICIAL","createdAt":"2017-05-29T17:24:35Z","feeling":0.81,"hashtags":["BGF","tbm","Bordeaux","Transformers"],
        "tags":[],"mentions":
        ["CaptainIncoming","SO_Bordeaux"],
        "pseudo":"Contributor","text":"RT @CaptainIncoming: Pendant ce temps là dans la belle ville de Bordeaux, France... #BGF #tbm #Bordeaux #Transformers  @SO_Bordeaux @Geek_F…"},
      {"id":"090796233730522968","type":"RT","category":"UNOFFICIAL","createdAt":"2017-05-29T16:12:52Z","feeling":0.01,"hashtags":["BGF","tbm","Bordeaux","Transformers"],
        "tags":[],"mentions":
        ["CaptainIncoming","SO_Bordeaux"],
        "pseudo":"Contributor","text":"RT @CaptainIncoming: Pendant ce temps là dans la belle ville de Bordeaux, France... #BGF #tbm #Bordeaux #Transformers  @SO_Bordeaux @Geek_F…"},
      {"id":"710410527750281968","type":"RT","category":"UNOFFICIAL","createdAt":"2017-05-29T13:22:05Z",
        "feeling":0.66,"hashtags":["BGF","tbm","Bordeaux","Transformers"],
        "tags":[],"mentions":
        ["CaptainIncoming","SO_Bordeaux"],
        "pseudo":"Contributor","text":"RT @CaptainIncoming: Pendant ce temps là dans la belle ville de Bordeaux, France... #BGF #tbm #Bordeaux #Transformers  @SO_Bordeaux @Geek_F…"}]
      }`;

  // mockRequest declaration

  let mustParams: Map<string, string[]> = new Map<string, string[]>();

  mustParams.set("limit", ["5"]);
  mustParams.set("offset", ["0"]);
  const mockRequestLimit5: RequestForm = new RequestForm("/api/tweets/", mustParams);

  mustParams = new Map<string, string[]>();

  mustParams.set("limit", ["1"]);
  mustParams.set("offset", ["0"]);
  const mockRequestLimit1: RequestForm = new RequestForm("/api/tweets/", mustParams);

  mustParams = new Map<string, string[]>();

  mustParams.set("limit", ["8"]);
  mustParams.set("offset", ["0"]);
  const mockBadRequestLimit5: RequestForm = new RequestForm("/api/tweets/mlkj", mustParams);

  mustParams = new Map<string, string[]>();
  mustParams.set("limit", ["3"]);
  mustParams.set("offset", ["0"]);
  const mockRequestLimit3: RequestForm = new RequestForm("/api/tweets/", mustParams);

  mustParams = new Map<string, string[]>();
  mustParams.set("limit", ["2"]);
  mustParams.set("offset", ["3"]);
  const mockRequestLimit2Offset3: RequestForm = new RequestForm("/api/tweets/", mustParams);

  const timePeriodFilter: TimePeriod = new TimePeriod(new Date("2017-05-29T17:24:35Z"), new Date("2017-05-29T13:22:05Z"));
  mustParams = new Map<string, string[]>();
  mustParams.set("limit", ["1"]);
  mustParams.set("offset", ["0"]);
  mustParams.set("dates", [timePeriodFilter.toUrlString()]);
  const mockRequestLimit1TimeFiltered: RequestForm = new RequestForm("/api/tweets/", mustParams);

  mustParams = new Map<string, string[]>();
  mustParams.set("limit", ["3"]);
  mustParams.set("offset", ["0"]);
  mustParams.set("dates", [timePeriodFilter.toUrlString()]);
  const mockRequestLimit3TimeFiltered: RequestForm = new RequestForm("/api/tweets/", mustParams);

  const HttpServiseMoq: TypeMoq.IMock<HttpRequestService> = TypeMoq.Mock.ofType<HttpRequestService>();
  beforeEach(() => {
    HttpServiseMoq.reset();
    configurationService = new ConfigurationService();
  });

  it("getRawData request two time, one with limit 1 one with limit to the total result when the answer is small", fakeAsync(() => {
    HttpServiseMoq
      .setup((me) => me.getRequestData(TypeMoq.It.isValue(mockRequestLimit1)))
      .returns(() => Promise.resolve(mockResponseLimit1Total5));

    HttpServiseMoq
      .setup((me) => me.getRequestData(TypeMoq.It.isValue(mockRequestLimit5)))
      .returns(() => Promise.resolve(mockResponseLimit5));

    tweetDataGetter = new TweetsDataGetter(HttpServiseMoq.object, configurationService);
    tweetDataGetter.getRawData();
    tick();
    HttpServiseMoq.verify(
      (me) => me.getRequestData(TypeMoq.It.isValue(mockRequestLimit1)),
      TypeMoq.Times.once()
    );
    HttpServiseMoq.verify(
      (me) => me.getRequestData(TypeMoq.It.isValue(mockRequestLimit5)),
      TypeMoq.Times.once()
    );
  }));

  it("getRawData get the right data as tweet-model list when the answer is small", fakeAsync(() => {
    let returned: TweetModel[];
    HttpServiseMoq
      .setup((me) => me.getRequestData(TypeMoq.It.isValue(mockRequestLimit1)))
      .returns(() => Promise.resolve(mockResponseLimit1Total5));
    HttpServiseMoq
      .setup((me) => me.getRequestData(TypeMoq.It.isValue(mockRequestLimit5)))
      .returns(() => Promise.resolve(mockResponseLimit5));
    tweetDataGetter = new TweetsDataGetter(HttpServiseMoq.object, configurationService);
    tweetDataGetter.getRawData()
      .then((answer: TweetModel[]) => returned = answer);
    tick();
    const expected = JSON.parse(mockResponseLimit5)["results"] as TweetModel[];
    expect(JSON.stringify(returned) === JSON.stringify(expected)).toBe(true);
  }));

  it("getRawData get the right data as tweet-model list when the answer is greater than my page limit", fakeAsync(() => {
    let returned: TweetModel[];
    configurationService.chartConf.SUB_REQUEST_LIMIT = 3;
    HttpServiseMoq
      .setup((me) => me.getRequestData(TypeMoq.It.isValue(mockRequestLimit1)))
      .returns(() => Promise.resolve(mockResponseLimit1Total5));
    HttpServiseMoq
      .setup((me) => me.getRequestData(TypeMoq.It.isValue(mockRequestLimit3)))
      .returns(() => Promise.resolve(mockResponseLimit3Total5));
    HttpServiseMoq
      .setup((me) => me.getRequestData(TypeMoq.It.isValue(mockRequestLimit2Offset3)))
      .returns(() => Promise.resolve(mockResponseLimit2Offset3Total5));
    tweetDataGetter = new TweetsDataGetter(HttpServiseMoq.object, configurationService);
    tweetDataGetter.getRawData()
      .then((answer: TweetModel[]) => returned = answer);
    tick();
    const expected = JSON.parse(mockResponseLimit5)["results"] as TweetModel[];
    expect(JSON.stringify(returned) === JSON.stringify(expected)).toBe(true);
  }));

  it("getRawData filters the tweet list by most recent date", fakeAsync(() => {
    let returned: TweetModel[];
    HttpServiseMoq
      .setup((me) => me.getRequestData(TypeMoq.It.isValue(mockRequestLimit1TimeFiltered)))
      .returns(() => Promise.resolve(mockResponseLimit1TimeFiltered));
    HttpServiseMoq
      .setup((me) => me.getRequestData(TypeMoq.It.isValue(mockRequestLimit3TimeFiltered)))
      .returns(() => Promise.resolve(mockResponseLimit3TimeFiltered));
    const tweetsDataGetter = new TweetsDataGetter(HttpServiseMoq.object, configurationService);
    tweetDataGetter.getRawData(timePeriodFilter)
      .then((answer: TweetModel[]) => returned = answer);
    tick();
    const expected = JSON.parse(mockResponseLimit3TimeFiltered)["results"] as TweetModel[];
    expect(JSON.stringify(returned) === JSON.stringify(expected)).toBe(true);
  }));
  //
  // it("getRawData get the right data as tweet-model list when the answer is greater than elasticsearch limit", fakeAsync(() => {
  //   let returned: TweetModel[];
  //   configurationService.chartConf.ELASTIC_LIMIT = 3;
  //   configurationService.chartConf.SUB_REQUEST_LIMIT = 2;
  //   HttpServiseMoq
  //     .setup((me) => me.getRequestData(TypeMoq.It.isValue(mockRequestLimit1)))
  //     .returns(() => Promise.resolve(mockResponseLimit1Total5));
  //   HttpServiseMoq
  //     .setup((me) => me.getRequestData(TypeMoq.It.isValue(mockRequestLimit3)))
  //     .returns(() => Promise.resolve(mockResponseLimit3Total5));
  //
  // }));
});
