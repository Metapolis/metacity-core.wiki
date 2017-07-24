import { TestBed, fakeAsync, tick } from "@angular/core/testing";
import { BaseRequestOptions, ConnectionBackend, Http, RequestOptions } from "@angular/http";
import { Response, ResponseOptions } from "@angular/http";
import { MockBackend, MockConnection } from "@angular/http/testing";

import { TweetsDataGetter } from "./tweets-data-getter";
import { ConfigurationService } from "../../../../shared/configuration.service";
import { MockHttpRequestService } from "../../../../shared/mock-http-request-service.spec";
import { HttpRequestService } from "../../../../shared/http-request.service";
import { RequestForm } from "../../../../common/request-form";

describe("Chart data getter for Tweets", () => {
  let tweetDataGetter: TweetsDataGetter;
  let mockHttp: MockHttpRequestService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        { provide: HttpRequestService, useClass: MockHttpRequestService},
        TweetsDataGetter
      ]
    });

    tweetDataGetter = TestBed.get(TweetsDataGetter);
    mockHttp = TestBed.get(HttpRequestService);
  });

  it("")

});
