import { TestBed, inject } from "@angular/core/testing";

import { AuthenticationService } from "./authentication.service";
import { HttpRequestService } from "./http-request.service";
import { RequestForm } from "../common/request-form";

describe("AuthenticationService", () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [AuthenticationService, HttpRequestService]
    });
  });

  it("should be created", inject([AuthenticationService], (service: AuthenticationService) => {
    expect(service).toBeTruthy();
  }));

  it("should communicate with httpRequestService", inject([AuthenticationService, HttpRequestService], (service: AuthenticationService, httpRequestService: HttpRequestService) => {
  }));
});
