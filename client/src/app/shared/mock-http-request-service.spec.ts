import { TestBed, fakeAsync, tick } from "@angular/core/testing";
import { BaseRequestOptions, ConnectionBackend, Http, RequestOptions } from "@angular/http";
import { Response, ResponseOptions } from "@angular/http";
import { MockBackend, MockConnection } from "@angular/http/testing";

import { ConfigurationService } from "../shared/configuration.service";
import { HttpRequestService } from "../shared/http-request.service";
import { RequestForm } from "../common/request-form";

export class MockHttpRequestService {
  private requestForm: RequestForm;
  private requestData: string;
  private mockError: Error;

  public setMockRequest(request: RequestForm): void {
    this.requestForm = request;
  }

  public getMockRequest(): RequestForm {
    return this.requestForm;
  }

  public setMockData(data: string): void {
    this.requestData = data;
  }

  public getMockData(): string {
    return this.requestData;
  }

  public setMockError(error: Error) {
    this.mockError = error;
  }

  public getRequestData(request: RequestForm): Promise<string> {
    if (this.mockError) {
      return Promise.reject(this.mockError.message || this.mockError);
    }
    if (request === this.getMockRequest()) {
      return Promise.resolve(this.getMockData());
    } else {
      return Promise.reject("Bad response from server");
    }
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
  it("request data get mock data if correct url", fakeAsync(() => {
    let answer: string;
    mockService.setMockData(mockMockData);
    mockService.setMockRequest(mockMockRequest);
    mockService.getRequestData(mockMockRequest)
      .then((response: string) => { answer = response; });
    tick();
    expect(answer).toBe(mockMockData);
  }));
  it("request data with wrong request raise a bad response from server error", fakeAsync(() => {
    let result: string;
    mockService.setMockData(mockMockData);
    mockService.setMockRequest(mockMockRequest);
    const badRequest: RequestForm = {
      path: "miaou",
      params: [
        {
          key: "ok",
          value: "bad"
        }
      ]
    };
    mockService.getRequestData(badRequest)
      .catch((err) => result = err);
    tick();
    expect(result).toBe("Bad response from server");
  }));
  it("Request an error from mock get an error back", fakeAsync(() => {
    const mockError: Error = new Error();
    let expected: Error;
    mockService.setMockError(mockError);
    mockService.getRequestData(mockMockRequest)
      .catch((e: Error) => { expected = e; });
    tick();
    expect(() => { throw (expected); }).toThrow(mockError);
  }));
  it("Request an error with error message get the message back", fakeAsync(() => {
    const mockMessage: string = "My mock error message";
    const mockError: Error = new Error(mockMessage);
    let expected: string;
    mockService.setMockError(mockError);
    mockService.getRequestData(mockMockRequest)
      .catch((e: string) => { expected = e; });
    tick();
    expect(expected).toBe(mockMessage);
  }));
});
