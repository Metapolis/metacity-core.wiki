import { TestBed, inject } from "@angular/core/testing";

import { AssetService } from "./asset.service";
import { LocationService } from "./location.service";
import { Image } from "../common/image";

describe("AssetService", () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [AssetService, LocationService]
    });
  });

  it("should be created", inject([AssetService], (service: AssetService) => {
    expect(service).toBeTruthy();
  }));

  it("should return logo of current Location", inject([AssetService, LocationService], (service: AssetService, location: LocationService) => {
    location.setCurrentLocationKey("LA_ROCHELLE");
    expect(service.getLocationLogo()).toEqual(new Image("../assets/img/logo_" + "la_rochelle" + ".png", "logo de " + "la_rochelle"));
  }));
});
