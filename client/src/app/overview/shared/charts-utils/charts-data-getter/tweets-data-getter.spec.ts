import { TestBed, fakeAsync, tick } from "@angular/core/testing";
import { BaseRequestOptions, ConnectionBackend, Http, RequestOptions } from "@angular/http";
import { Response, ResponseOptions } from "@angular/http";
import { MockBackend, MockConnection } from "@angular/http/testing";

import { TweetsDataGetter } from "./tweets-data-getter";
import { ConfigurationService } from "../../../../shared/configuration.service";
import { HttpRequestService } from "../../../../shared/http-request.service";
import { RequestForm } from "../../../../common/request-form";

class MockHttpRequestService {
  private requestForm: RequestForm;

  public setMockRequest(request: RequestForm): void {
    this.requestForm = request;
  }

  public getMockRequest(): RequestForm {
    return this.requestForm;
  }

  public setMockData(data: string): void {

  }

  public getMockData(): string {
    return
  }
}

describe("test the mock http request service", () => {
  let mockService: MockHttpRequestService;
  const mockMockRequest: RequestForm = {
    path: "/api/mockme",
    params: [
      {
        key: "roberto",
        value: "123456"
      },
      {
        key: "jacko",
        value: "zoulou"
      }
    ]
  };
  const mockMockData: string = "123456picksomme cherry up";
  beforeEach(() => {
    mockService = new MockHttpRequestService();
  });

  it("set request as it should get request as given", () => {
    mockService.setMockRequest(mockMockRequest);
    expect(mockService.getMockRequest()).toBe(mockMockRequest);
  });
  it("set mock data get mock data back", () => {
    mockService.setMockData(mockMockData);
    expect(mockService.getMockData()).toBe(mockMockData);
  });
});

describe('Chart data getter for Tweets', () => {
  beforeEach(() => {
    // const httpService: HttpRequestService = new HttpRequestService();

  });

});
