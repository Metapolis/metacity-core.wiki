import { TestBed } from "@angular/core/testing";

import { RequestForm } from "./request-form";

describe("test request form", () => {
  let path: string;
  let mustParams: Map<string, string[]>;
  let shouldParams: Map<string, string[]>;

  beforeEach(() => {
    path = "/api/test";
    mustParams = new Map<string, string[]>();
    mustParams.set("limit", ["1500"]);

  });

  it("create a new form with only must params, data is reachable", () => {
    const request: RequestForm = new RequestForm(path, mustParams);

    expect(request.path).toBe(path);
    expect(request.mustParams).toBe(mustParams);
  });

  it("create a new form with must and should params, data is reachable", () => {
    shouldParams = new Map<string, string[]>();
    shouldParams.set("offset", ["200"]);
    const request: RequestForm = new RequestForm(path, mustParams, shouldParams);

    expect(request.path).toBe(path);
    expect(request.mustParams).toBe(mustParams);
    expect(request.shouldParams).toBe(shouldParams);
  });

  it("try access to should param if not initialisate return empty map", () => {
    const request: RequestForm = new RequestForm(path, mustParams);

    expect(JSON.stringify(request.shouldParams)).toBe(JSON.stringify(new Map<string, string[]>()));

  });
});
