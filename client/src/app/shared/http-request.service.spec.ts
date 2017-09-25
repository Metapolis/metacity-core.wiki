import {} from "jasmine";
import { Injectable, ReflectiveInjector } from "@angular/core";
import { async, fakeAsync, tick } from "@angular/core/testing";
import { BaseRequestOptions, ConnectionBackend, Http, RequestOptions } from "@angular/http";
import { Response, ResponseOptions } from "@angular/http";
import { MockBackend, MockConnection } from "@angular/http/testing";

import { HttpRequestService } from "./http-request.service";
import { RequestForm } from "../common/request-form";
import {SaveCircle} from "../admin/circle/create-circle/save-circle";

describe("Set server parameters", () => {
  this.injector = ReflectiveInjector.resolveAndCreate([
    { provide: ConnectionBackend, useClass: MockBackend },
    { provide: RequestOptions, useClass: BaseRequestOptions },
    Http,
    HttpRequestService,
  ]);
  this.backend = this.injector.get(ConnectionBackend) as MockBackend;
  this.backend.connections.subscribe((connection: any) => this.lastConnection = connection);
  this.httpRequestService = this.injector.get(HttpRequestService);
  it("Set server adress Get server adress", (done) => {
    this.httpRequestService.setServerAddress("localhost");
    this.httpRequestService.getServerAddress()
      .then((address) => {
        expect(address).toBe("localhost");
        done();
      })
      .catch((error) => done.fail("Error"));
  });
  it("Set server Port Get server Port", (done) => {
    const mockPort: number = 2525;
    this.httpRequestService.setServerPort(mockPort);
    this.httpRequestService.getServerPort()
      .then((port) => {
        expect(port).toBe(mockPort);
        done();
      })
      .catch((error) => done.fail("Error"));
  });
});

describe("get data from server", () => {
  beforeEach(() => {
    this.injector = ReflectiveInjector.resolveAndCreate([
      { provide: ConnectionBackend, useClass: MockBackend },
      { provide: RequestOptions, useClass: BaseRequestOptions },
      Http,
      HttpRequestService,
    ]);
    this.backend = this.injector.get(ConnectionBackend) as MockBackend;
    this.backend.connections.subscribe((connection: any) => this.lastConnection = connection);
    this.httpRequestService = this.injector.get(HttpRequestService);
    this.http = this.injector.get(Http);
    const serverPort: number = 4200;
    const serverAdress: string = "https://metacity.xyz";
    this.httpRequestService.setServerPort(serverPort);
    this.httpRequestService.setServerAddress(serverAdress);
    const mustParams: Map<string, string[]> = new Map<string, string[]>();
    mustParams.set("login", ["roberto"]);
    mustParams.set("password", ["shut"]);
    const mockUrlValue: RequestForm =
      new RequestForm("trafics/accidents", mustParams);
    this.mockUrlValue = mockUrlValue;
  });

  it("Fetch Data try to connect to the server address and port work on server side", () => {
    this.httpRequestService.sendRequest("/api/foobar");
    expect(this.lastConnection).toBeDefined("no http service connection at all?");
    expect(this.lastConnection.request.url).toMatch(/api\/foobar$/, "url invalid");
    expect(this.lastConnection.request.url).toBe("https://metacity.xyz:4200/api/foobar", "url not fully written");
  });
  it("Request Content fetch a content string", fakeAsync(() => {
    let result: string;
    const mockRespond: string = "It could be a JSON";
    this.httpRequestService.sendRequest().then((answer: string) => result = answer);
    this.lastConnection.mockRespond(new Response(new ResponseOptions({
      body: mockRespond
    })));
    tick();
    expect(result).toEqual(mockRespond);
  }));
  it("Give key/values only with must params retrive URL with simple data", () => {
    expect(this.httpRequestService.forgeURL(this.mockUrlValue)).toBe("/api/trafics/accidents?login=roberto&password=shut");
  });
  it("Give key with multiple values retrive the right URL", () => {
    this.mockUrlValue.mustParams.set("multiple", ["A", "B", "C"]);
    const url: string = this.httpRequestService.forgeURL(this.mockUrlValue);
    expect(url).toBe("/api/trafics/accidents?login=roberto&password=shut&multiple=A,B,C");
  });
  it("Give should parameters retrive the right URL", () => {
    this.mockUrlValue.shouldParams.set("should", ["A", "B", "C"]);
    const url: string = this.httpRequestService.forgeURL(this.mockUrlValue);
    expect(url).toBe("/api/trafics/accidents?login=roberto&password=shut&should=;A,B,C");
  });
  it("A parameter has must and should arguments retrive the right URL", () => {
    this.mockUrlValue.mustParams.set("mustAndShould", ["A", "B", "C"]);
    this.mockUrlValue.shouldParams.set("mustAndShould", ["D", "E", "F"]);
    const url: string = this.httpRequestService.forgeURL(this.mockUrlValue);
    expect(url).toBe("/api/trafics/accidents?login=roberto&password=shut&mustAndShould=A,B,C;D,E,F");
  });
  it("Request get data return the data", fakeAsync(() => {
    let result: string;
    const mockRespond: string = "It could be a JSON as well";
    this.httpRequestService.getRequestData(this.mockUrlValue).then((answer: string) => result = answer);
    this.lastConnection.mockRespond(new Response(new ResponseOptions({
      body: mockRespond
    })));
    tick();
    expect(result).toEqual(mockRespond);
  }));
  it("HTTP POST request fetches the data correctly", fakeAsync (() =>{
    const path: string = "collectivities/accessKey/circle";
    const saveCircle = new SaveCircle();
    saveCircle.name = "michel";
    saveCircle.roles = ["bresil"];
    saveCircle.description = "velux";
    saveCircle.avatarURL = "myavatar";

    const mockRespond = {
      "name": "michel",
      "roles": ["bresil"],
      "description": "velux",
      "avatarURL": "myavatar"
    };
    this.httpRequestService.postRequest(path, saveCircle)
      .then((answer: string) => true);
    this.lastConnection.mockRespond(new Response(new ResponseOptions({
      body: JSON.stringify(mockRespond)
    })));
    tick();
    console.log("la requete %s", this.lastConnection.request.getBody());
    expect(this.lastConnection.request.getBody()).toEqual(JSON.stringify(mockRespond));
  }));
  it("Post Request failing to fetch data", fakeAsync(() => {
    let result: string;
    let error: any;
    const path: string = "collectivities/accessKey/circle";
    const saveCircle = new SaveCircle();
    saveCircle.name = "michel";
    saveCircle.roles = ["bresil"];
    saveCircle.description = "velux";
    saveCircle.avatarURL = "myavatar";
    this.httpRequestService.postRequest(path, saveCircle)
      .then((answer: string) => result = answer)
      .catch((err: any) => error = err);
    this.lastConnection.mockRespond(new Response(new ResponseOptions({
      status: 404,
      statusText: "Could not fetch the data"
    })));
    tick();
    expect(result).toBeUndefined();
    expect(error).toBeDefined();
  }));
  it("Get Request doesn't return 2xx raise exception", fakeAsync(() => {
    let result: string;
    let error: any;
    this.httpRequestService.getRequestData(this.mockUrlValue)
      .then((answer: string) => result = answer)
      .catch((err: any) => error = err);
    this.lastConnection.mockRespond(new Response(new ResponseOptions({
      status: 404,
      statusText: "Too Bad"
    })));
    tick();
    expect(result).toBeUndefined();
    expect(error).toBeDefined();
  }));
});
