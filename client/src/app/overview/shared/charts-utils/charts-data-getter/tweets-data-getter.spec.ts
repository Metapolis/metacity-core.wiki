import { TestBed, fakeAsync, tick } from "@angular/core/testing";
import { BaseRequestOptions, ConnectionBackend, Http, RequestOptions } from "@angular/http";
import { Response, ResponseOptions } from "@angular/http";
import { MockBackend, MockConnection } from "@angular/http/testing";
import { mock, instance, verify, when, capture } from "ts-mockito";

import { TweetsDataGetter } from "./tweets-data-getter";
import { ConfigurationService } from "../../../../shared/configuration.service";
import { MockHttpRequestService } from "../../../../shared/mock-http-request-service.spec";
import { HttpRequestService } from "../../../../shared/http-request.service";
import { RequestForm } from "../../../../common/request-form";

describe("Chart data getter for Tweets", () => {
  let mockitoHttp: HttpRequestService;
  let tweetDataGetter: TweetsDataGetter;
  let mockHttp: HttpRequestService;

  const mockResponse: string = `{"total":288,"results":
  [{"id":"858509015580342968","type":"RT","category":"UNOFFICIAL","createdAt":"2017-05-29T17:24:35Z","feeling":0.81,"hashtags":["BGF","tbm","Bordeaux","Transformers"],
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

  const mockRequest: RequestForm = {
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

  const mockBadRequest: RequestForm = {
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

  beforeEach(() => {
    mockitoHttp = mock(HttpRequestService);
    
  });
  it("Request data the right request is sent", fakeAsync(() => {
    when(mockitoHttp.getRequestData(mockRequest)).thenReturn(Promise.resolve(mockResponse));
    mockHttp = instance(mockitoHttp);
    tweetDataGetter = new TweetsDataGetter(mockHttp);
    tweetDataGetter.getRawData();
    tick();
    const [sended] = capture(mockitoHttp.getRequestData).last();
    expect(JSON.stringify(sended) === JSON.stringify(mockRequest)).toBe(true);
  }));

});
