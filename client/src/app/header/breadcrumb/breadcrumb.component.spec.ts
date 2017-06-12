import { async, ComponentFixture, TestBed } from "@angular/core/testing";

import { BreadcrumbComponent } from "./breadcrumb.component";

import { AssetService } from "../../shared/asset.service";
import { LocationService } from "../../shared/location.service";

describe("BreadcrumbComponent", () => {
  let component: BreadcrumbComponent;
  let fixture: ComponentFixture<BreadcrumbComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ BreadcrumbComponent ],
      providers: [ AssetService, LocationService ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(BreadcrumbComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should be created", () => {
    expect(component).toBeTruthy();
  });
});
