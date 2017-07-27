import { TestBed, fakeAsync, tick } from "@angular/core/testing";
import { BaseRequestOptions, ConnectionBackend, Http, RequestOptions } from "@angular/http";
import { Response, ResponseOptions } from "@angular/http";
import { MockBackend, MockConnection } from "@angular/http/testing";
// import { mock, instance, verify, when, capture } from "ts-mockito";
import * as TypeMoq from "typemoq";

import { TweetsDataGetter } from "./tweets-data-getter";
import { ConfigurationService } from "../../../../shared/configuration.service";
import { MockHttpRequestService } from "../../../../shared/mock-http-request-service.spec";
import { HttpRequestService } from "../../../../shared/http-request.service";
import { RequestForm } from "../../../../common/request-form";

describe("Chart data getter for Tweets", () => {
  let tweetDataGetter: TweetsDataGetter;

  const mockResponseLimit1: string = `{"total":5,"results":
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

  const mockRequestLimit5: RequestForm = {
    path: "/api/tweets/",
    params: [
      {
        key: "limit",
        value: "5"
      },
      {
        key: "offset",
        value: "0"
      }
    ]
  };

  const mockRequestLimit1: RequestForm = {
    path: "/api/tweets/",
    params: [
      {
        key: "limit",
        value: "1"
      },
      {
        key: "offset",
        value: "0"
      }
    ]
  };

  const mockBadRequestLimit5: RequestForm = {
    path: "/api/tweets/mlkj",
    params: [
      {
        key: "limit",
        value: "5"
      },
      {
        key: "offset",
        value: "0"
      }
    ]
  };

  const tmoq: TypeMoq.IMock<HttpRequestService> = TypeMoq.Mock.ofType<HttpRequestService>();
  beforeEach(() => {
    tmoq.reset();
  });

  // it("Request data the right request is sent", fakeAsync(() => {
  //   when(mockitoHttp.getRequestData((argument: RequestForm) => {return true;} )).thenReturn(Promise.resolve(mockResponse));
  //   mockHttp = instance(mockitoHttp);
  //   tweetDataGetter = new TweetsDataGetter(mockHttp);
  //   tweetDataGetter.getRawData();
  //   tick();
  //   const [sended] = capture(mockitoHttp.getRequestData).last();
  //   expect(JSON.stringify(sended) === JSON.stringify(mockRequest)).toBe(true);
  // }));

  it("Get raw data request two time, one with limit 1 one with limit to the total result when the answer is small", fakeAsync(() => {
    tmoq
      .setup((me) => me.getRequestData(TypeMoq.It.isValue(mockRequestLimit1)))
      .returns(() => Promise.resolve(mockResponseLimit1));

    tmoq
      .setup((me) => me.getRequestData(TypeMoq.It.isValue(mockRequestLimit5)))
      .returns(() => Promise.resolve(mockResponseLimit5));

    tweetDataGetter = new TweetsDataGetter(tmoq.object);
    tweetDataGetter.getRawData();
    tick();
    tmoq.verify(
      (me) => me.getRequestData(TypeMoq.It.isValue(mockRequestLimit1)),
      TypeMoq.Times.once()
    );
    tmoq.verify(
      (me) => me.getRequestData(TypeMoq.It.isValue(mockRequestLimit5)),
      TypeMoq.Times.once()
    );
  }));

});
