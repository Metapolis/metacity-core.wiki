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

  const mockResponseTotal5: string = `{"total":5,"results":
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
        "pseudo":"Contributor","text":"RT @CaptainIncoming: Pendant ce temps là dans la belle ville de Bordeaux, France... #BGF #tbm #Bordeaux #Transformers  @SO_Bordeaux @Geek_F…"}
    ]}`;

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
        "pseudo":"Contributor","text":"RT @CaptainIncoming: Pendant ce temps là dans la belle ville de Bordeaux, France... #BGF #tbm #Bordeaux #Transformers  @SO_Bordeaux @Geek_F…"}
    ]}`;

  const mockResponseLimit2Offset3Total5: string = `{"total":5,"results":
    [
      {"id":"861531489144198868","type":"RT","category":"UNOFFICIAL","createdAt":"2017-05-28T18:07:17Z","feeling":0.29,"hashtags":["BGF","tbm","Bordeaux","Transformers"],
        "tags":[],"mentions":
        ["CaptainIncoming","SO_Bordeaux"],
        "pseudo":"Contributor","text":"RT @CaptainIncoming: Pendant ce temps là dans la belle ville de Bordeaux, France... #BGF #tbm #Bordeaux #Transformers  @SO_Bordeaux @Geek_F…"},
      {"id":"609971122802098868","type":"RT","category":"UNOFFICIAL","createdAt":"2017-05-28T18:02:23Z","feeling":0.15,"hashtags":["BGF","tbm","Bordeaux","Transformers"],
        "tags":[],"mentions":
        ["CaptainIncoming","SO_Bordeaux"],
        "pseudo":"Contributor","text":"RT @CaptainIncoming: Pendant ce temps là dans la belle ville de Bordeaux, France... #BGF #tbm #Bordeaux #Transformers  @SO_Bordeaux @Geek_F…"}
    ]}`;

  const mockResponseLimit1TimeFilteredTo3: string = `{"total":3,"results":
    [
      {"id":"858509015580342968","type":"RT","category":"UNOFFICIAL","createdAt":"2017-05-29T17:24:35Z","feeling":0.81,"hashtags":["BGF","tbm","Bordeaux","Transformers"],
        "tags":[],"mentions":
        ["CaptainIncoming","SO_Bordeaux"],
        "pseudo":"Contributor","text":"RT @CaptainIncoming: Pendant ce temps là dans la belle ville de Bordeaux, France... #BGF #tbm #Bordeaux #Transformers  @SO_Bordeaux @Geek_F…"}
    ]}`;

  const mockResponseLimit3TimeFilteredTo3: string = `{"total":3,"results":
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
        "pseudo":"Contributor","text":"RT @CaptainIncoming: Pendant ce temps là dans la belle ville de Bordeaux, France... #BGF #tbm #Bordeaux #Transformers  @SO_Bordeaux @Geek_F…"}
    ]}`;

  const mockResponseLimit1TimeFilteredTo2: string = `{"total":2,"results":
    [
      {"id":"861531489144198868","type":"RT","category":"UNOFFICIAL","createdAt":"2017-05-28T18:07:17Z","feeling":0.29,"hashtags":["BGF","tbm","Bordeaux","Transformers"],
        "tags":[],"mentions":
        ["CaptainIncoming","SO_Bordeaux"],
        "pseudo":"Contributor","text":"RT @CaptainIncoming: Pendant ce temps là dans la belle ville de Bordeaux, France... #BGF #tbm #Bordeaux #Transformers  @SO_Bordeaux @Geek_F…"}
    ]}`;

  const mockResponseLimit2TimeFilteredTo2: string = `{"total":2,"results":
    [
      {"id":"861531489144198868","type":"RT","category":"UNOFFICIAL","createdAt":"2017-05-28T18:07:17Z","feeling":0.29,"hashtags":["BGF","tbm","Bordeaux","Transformers"],
        "tags":[],"mentions":
        ["CaptainIncoming","SO_Bordeaux"],
        "pseudo":"Contributor","text":"RT @CaptainIncoming: Pendant ce temps là dans la belle ville de Bordeaux, France... #BGF #tbm #Bordeaux #Transformers  @SO_Bordeaux @Geek_F…"},
      {"id":"609971122802098868","type":"RT","category":"UNOFFICIAL","createdAt":"2017-05-28T18:02:23Z","feeling":0.15,"hashtags":["BGF","tbm","Bordeaux","Transformers"],
        "tags":[],"mentions":
        ["CaptainIncoming","SO_Bordeaux"],
        "pseudo":"Contributor","text":"RT @CaptainIncoming: Pendant ce temps là dans la belle ville de Bordeaux, France... #BGF #tbm #Bordeaux #Transformers  @SO_Bordeaux @Geek_F…"}
    ]}`;

  const mockResponseLimit2TimeFilteredTo3: string = `{"total":5,"results":
    [
      {"id":"858509015580342968","type":"RT","category":"UNOFFICIAL","createdAt":"2017-05-29T17:24:35Z","feeling":0.81,"hashtags":["BGF","tbm","Bordeaux","Transformers"],
        "tags":[],"mentions":
        ["CaptainIncoming","SO_Bordeaux"],
        "pseudo":"Contributor","text":"RT @CaptainIncoming: Pendant ce temps là dans la belle ville de Bordeaux, France... #BGF #tbm #Bordeaux #Transformers  @SO_Bordeaux @Geek_F…"},
      {"id":"090796233730522968","type":"RT","category":"UNOFFICIAL","createdAt":"2017-05-29T16:12:52Z","feeling":0.01,"hashtags":["BGF","tbm","Bordeaux","Transformers"],
        "tags":[],"mentions":
        ["CaptainIncoming","SO_Bordeaux"],
        "pseudo":"Contributor","text":"RT @CaptainIncoming: Pendant ce temps là dans la belle ville de Bordeaux, France... #BGF #tbm #Bordeaux #Transformers  @SO_Bordeaux @Geek_F…"}
    ]}`;

  const mockResponseLimit1Offset2TimeFilteredTo3: string = `{"total":3,"results":
    [
      {"id":"710410527750281968","type":"RT","category":"UNOFFICIAL","createdAt":"2017-05-29T13:22:05Z",
        "feeling":0.66,"hashtags":["BGF","tbm","Bordeaux","Transformers"],
        "tags":[],"mentions":
        ["CaptainIncoming","SO_Bordeaux"],
        "pseudo":"Contributor","text":"RT @CaptainIncoming: Pendant ce temps là dans la belle ville de Bordeaux, France... #BGF #tbm #Bordeaux #Transformers  @SO_Bordeaux @Geek_F…"}
    ]}`;

  const mockResponseTotal0: string = `{"total":0,"results":[]}`;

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

  const timePeriodFilter3: TimePeriod = new TimePeriod(new Date("2017-05-29T13:22:05Z"), new Date("2017-05-29T17:24:35Z"));
  mustParams = new Map<string, string[]>();
  mustParams.set("limit", ["1"]);
  mustParams.set("offset", ["0"]);
  mustParams.set("dates", [timePeriodFilter3.toUrlString()]);
  const mockRequestLimit1TimeFilteredTo3: RequestForm = new RequestForm("/api/tweets/", mustParams);

  mustParams = new Map<string, string[]>();
  mustParams.set("limit", ["3"]);
  mustParams.set("offset", ["0"]);
  mustParams.set("dates", [timePeriodFilter3.toUrlString()]);
  const mockRequestLimit3TimeFiltered: RequestForm = new RequestForm("/api/tweets/", mustParams);

  const timePeriodFilter5: TimePeriod = new TimePeriod(new Date("2017-05-28T18:02:23Z"), new Date("2017-05-29T17:24:35Z"));
  mustParams = new Map<string, string[]>();
  mustParams.set("limit", ["1"]);
  mustParams.set("offset", ["0"]);
  mustParams.set("dates", [timePeriodFilter5.toUrlString()]);
  const mockRequestLimit1TimeFilteredTo5: RequestForm = new RequestForm("/api/tweets/", mustParams);

  const timePeriodFilter2: TimePeriod = new TimePeriod(new Date("2017-05-28T18:02:23Z"), new Date("2017-05-29T05:43:29.000Z"));
  mustParams = new Map<string, string[]>();
  mustParams.set("limit", ["1"]);
  mustParams.set("offset", ["0"]);
  mustParams.set("dates", [timePeriodFilter2.toUrlString()]);
  const mockRequestLimit1TimeFilteredTo2: RequestForm = new RequestForm("/api/tweets/", mustParams);

  mustParams = new Map<string, string[]>();
  mustParams.set("limit", ["2"]);
  mustParams.set("offset", ["0"]);
  mustParams.set("dates", [timePeriodFilter2.toUrlString()]);
  const mockRequestLimit2TimeFilteredTo2: RequestForm = new RequestForm("/api/tweets/", mustParams);

  const timePeriodFilter3bis: TimePeriod = new TimePeriod(new Date("2017-05-29T05:43:29.000Z"), new Date("2017-05-29T17:24:35Z"));
  mustParams = new Map<string, string[]>();
  mustParams.set("limit", ["1"]);
  mustParams.set("offset", ["0"]);
  mustParams.set("dates", [timePeriodFilter3bis.toUrlString()]);
  const mockRequestLimit1TimeFilteredTo3bis: RequestForm = new RequestForm("/api/tweets/", mustParams);

  mustParams = new Map<string, string[]>();
  mustParams.set("limit", ["2"]);
  mustParams.set("offset", ["0"]);
  mustParams.set("dates", [timePeriodFilter3bis.toUrlString()]);
  const mockRequestLimit2TimeFilteredTo3bis: RequestForm = new RequestForm("/api/tweets/", mustParams);

  mustParams = new Map<string, string[]>();
  mustParams.set("limit", ["1"]);
  mustParams.set("offset", ["2"]);
  mustParams.set("dates", [timePeriodFilter3bis.toUrlString()]);
  const mockRequestLimit1Offest2TimeFilteredTo3bis: RequestForm = new RequestForm("/api/tweets/", mustParams);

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
      .returns(() => Promise.resolve(mockResponseTotal5));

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
      .returns(() => Promise.resolve(mockResponseTotal5));
    tweetDataGetter = new TweetsDataGetter(HttpServiseMoq.object, configurationService);
    tweetDataGetter.getRawData()
      .then((answer: TweetModel[]) => returned = answer);
    tick();
    const expected = JSON.parse(mockResponseTotal5)["results"] as TweetModel[];
    expect(returned).toEqual(expected);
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
    const expected = JSON.parse(mockResponseTotal5)["results"] as TweetModel[];
    expect(returned).toEqual(expected);
  }));

  it("getRawData filters the tweet list by most recent date", fakeAsync(() => {
    let returned: TweetModel[];
    HttpServiseMoq
      .setup((me) => me.getRequestData(TypeMoq.It.isValue(mockRequestLimit1TimeFilteredTo3)))
      .returns(() => Promise.resolve(mockResponseLimit1TimeFilteredTo3));
    HttpServiseMoq
      .setup((me) => me.getRequestData(TypeMoq.It.isValue(mockRequestLimit3TimeFiltered)))
      .returns(() => Promise.resolve(mockResponseLimit3TimeFilteredTo3));
    const tweetsDataGetter = new TweetsDataGetter(HttpServiseMoq.object, configurationService);
    tweetDataGetter.getRawData(timePeriodFilter3)
      .then((answer: TweetModel[]) => returned = answer);
    tick();
    const expected = JSON.parse(mockResponseLimit3TimeFilteredTo3)["results"] as TweetModel[];
    expect(JSON.stringify(returned) === JSON.stringify(expected)).toBe(true);
  }));

  it(".getRawData with specific time period do the 6 requests needed in case of data amount higher than elasticsearch limit and one sub request is higher of sub request limit", fakeAsync(() => {
    configurationService.chartConf.ELASTIC_LIMIT = 3;
    configurationService.chartConf.SUB_REQUEST_LIMIT = 2;
    HttpServiseMoq
      .setup((me) => me.getRequestData(TypeMoq.It.isValue(mockRequestLimit1TimeFilteredTo5)))
      .returns(() => Promise.resolve(mockResponseLimit1Total5));
    HttpServiseMoq
      .setup((me) => me.getRequestData(TypeMoq.It.isValue(mockRequestLimit1TimeFilteredTo2)))
      .returns(() => Promise.resolve(mockResponseLimit1TimeFilteredTo2));
    HttpServiseMoq
      .setup((me) => me.getRequestData(TypeMoq.It.isValue(mockRequestLimit1TimeFilteredTo3bis)))
      .returns(() => Promise.resolve(mockResponseLimit1TimeFilteredTo3));
    HttpServiseMoq
      .setup((me) => me.getRequestData(TypeMoq.It.isValue(mockRequestLimit2TimeFilteredTo2)))
      .returns(() => Promise.resolve(mockResponseLimit2TimeFilteredTo2));
    HttpServiseMoq
      .setup((me) => me.getRequestData(TypeMoq.It.isValue(mockRequestLimit2TimeFilteredTo3bis)))
      .returns(() => Promise.resolve(mockResponseLimit2TimeFilteredTo3));
    HttpServiseMoq
      .setup((me) => me.getRequestData(TypeMoq.It.isValue(mockRequestLimit1Offest2TimeFilteredTo3bis)))
      .returns(() => Promise.resolve(mockResponseLimit1Offset2TimeFilteredTo3));

    tweetDataGetter = new TweetsDataGetter(HttpServiseMoq.object, configurationService);
    const timePeriod: TimePeriod = new TimePeriod(new Date("2017-05-29T17:24:35Z"), new Date("2017-05-28T18:02:23Z"));
    tweetDataGetter.getRawData(timePeriod);
    tick();
    const requestList: RequestForm[] = [
      mockRequestLimit1TimeFilteredTo5,
      mockRequestLimit1TimeFilteredTo2,
      mockRequestLimit1TimeFilteredTo3bis,
      mockRequestLimit2TimeFilteredTo2,
      mockRequestLimit2TimeFilteredTo3bis,
      mockRequestLimit1Offest2TimeFilteredTo3bis
    ];
    for (const request of requestList) {
      HttpServiseMoq.verify(
        (me) => me.getRequestData(TypeMoq.It.isValue(request)),
        TypeMoq.Times.once()
      );
    }

  }));

  it("getRawData get the right data as tweet-model list when the answer is greater than elasticsearch limit", fakeAsync(() => {
    let returned: TweetModel[];
    configurationService.chartConf.ELASTIC_LIMIT = 3;
    configurationService.chartConf.SUB_REQUEST_LIMIT = 2;
    HttpServiseMoq
      .setup((me) => me.getRequestData(TypeMoq.It.isValue(mockRequestLimit1TimeFilteredTo5)))
      .returns(() => Promise.resolve(mockResponseLimit1Total5));
    HttpServiseMoq
      .setup((me) => me.getRequestData(TypeMoq.It.isValue(mockRequestLimit1TimeFilteredTo2)))
      .returns(() => Promise.resolve(mockResponseLimit1TimeFilteredTo2));
    HttpServiseMoq
      .setup((me) => me.getRequestData(TypeMoq.It.isValue(mockRequestLimit1TimeFilteredTo3bis)))
      .returns(() => Promise.resolve(mockResponseLimit1TimeFilteredTo3));
    HttpServiseMoq
      .setup((me) => me.getRequestData(TypeMoq.It.isValue(mockRequestLimit2TimeFilteredTo2)))
      .returns(() => Promise.resolve(mockResponseLimit2TimeFilteredTo2));
    HttpServiseMoq
      .setup((me) => me.getRequestData(TypeMoq.It.isValue(mockRequestLimit2TimeFilteredTo3bis)))
      .returns(() => Promise.resolve(mockResponseLimit2TimeFilteredTo3));
    HttpServiseMoq
      .setup((me) => me.getRequestData(TypeMoq.It.isValue(mockRequestLimit1Offest2TimeFilteredTo3bis)))
      .returns(() => Promise.resolve(mockResponseLimit1Offset2TimeFilteredTo3));

    tweetDataGetter = new TweetsDataGetter(HttpServiseMoq.object, configurationService);
    const timePeriod: TimePeriod = new TimePeriod(new Date("2017-05-29T17:24:35Z"), new Date("2017-05-28T18:02:23Z"));
    tweetDataGetter.getRawData(timePeriod)
      .then((result: TweetModel[]) => returned = result);
    tick();
    const expected: TweetModel[] = JSON.parse(mockResponseTotal5)["results"] as TweetModel[];
    function compare(sortedA: TweetModel, sortedB: TweetModel) {
      if (sortedA.id > sortedB.id) {
        return -1;
      }
      return 1;
    }
    expect(returned.sort(compare)).toEqual(expected.sort(compare));
  }));

  it("getRawData return an empty list if total result is null", fakeAsync(() => {
    let returned: TweetModel[];
    HttpServiseMoq
      .setup((me) => me.getRequestData(TypeMoq.It.isValue(mockRequestLimit1)))
      .returns(() => Promise.resolve(mockResponseTotal0));
    tweetDataGetter = new TweetsDataGetter(HttpServiseMoq.object, configurationService);
    tweetDataGetter.getRawData()
      .then((result: TweetModel[]) => returned = result);
    tick();
    expect(returned).toEqual([]);
  }));

  it("getRawData when no period specified and over elasticsearch limit, get data anyway", fakeAsync(() => {
    let returned: TweetModel[];
    configurationService.chartConf.ELASTIC_LIMIT = 3;
    configurationService.chartConf.SUB_REQUEST_LIMIT = 2;
    configurationService.chartConf.BEGIN_OF_TIMES_TWEETS = "2017-05-29T17:24:35Z";

    HttpServiseMoq
      .setup((me) => me.getRequestData(TypeMoq.It.isValue(mockRequestLimit1TimeFilteredTo5)))
      .returns(() => Promise.resolve(mockResponseLimit1Total5));
    HttpServiseMoq
      .setup((me) => me.getRequestData(TypeMoq.It.isValue(mockRequestLimit1TimeFilteredTo2)))
      .returns(() => Promise.resolve(mockResponseLimit1TimeFilteredTo2));
    HttpServiseMoq
      .setup((me) => me.getRequestData(TypeMoq.It.isValue(mockRequestLimit1TimeFilteredTo3bis)))
      .returns(() => Promise.resolve(mockResponseLimit1TimeFilteredTo3));
    HttpServiseMoq
      .setup((me) => me.getRequestData(TypeMoq.It.isValue(mockRequestLimit2TimeFilteredTo2)))
      .returns(() => Promise.resolve(mockResponseLimit2TimeFilteredTo2));
    HttpServiseMoq
      .setup((me) => me.getRequestData(TypeMoq.It.isValue(mockRequestLimit2TimeFilteredTo3bis)))
      .returns(() => Promise.resolve(mockResponseLimit2TimeFilteredTo3));
    HttpServiseMoq
      .setup((me) => me.getRequestData(TypeMoq.It.isValue(mockRequestLimit1Offest2TimeFilteredTo3bis)))
      .returns(() => Promise.resolve(mockResponseLimit1Offset2TimeFilteredTo3));

    jasmine.clock().install();
    const now = new Date("2017-05-28T18:02:23Z");
    jasmine.clock().mockDate(now);
    tweetDataGetter = new TweetsDataGetter(HttpServiseMoq.object, configurationService);
    tweetDataGetter.getRawData()
      .then((result: TweetModel[]) => returned = result);
    jasmine.clock().tick(0);
    jasmine.clock().uninstall();
    tick();
    const expected: TweetModel[] = JSON.parse(mockResponseTotal5)["results"] as TweetModel[];
    function compare(sortedA: TweetModel, sortedB: TweetModel) {
      if (sortedA.id > sortedB.id) {
        return -1;
      }
      return 1;
    }
    expect(returned.sort(compare)).toEqual(expected.sort(compare));

  }));
});
