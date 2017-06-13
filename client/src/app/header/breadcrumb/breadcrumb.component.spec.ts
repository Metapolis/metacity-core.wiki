import { async, ComponentFixture, TestBed } from "@angular/core/testing";
import { RouterTestingModule } from "@angular/router/testing";
import {Ng2BreadcrumbModule} from "ng2-breadcrumb/ng2-breadcrumb";

import { BreadcrumbComponent } from "./breadcrumb.component";

import { BreadcrumbService } from "ng2-breadcrumb/ng2-breadcrumb";
import { AssetService } from "../../shared/asset.service";
import { LocationService } from "../../shared/location.service";

describe("BreadcrumbComponent", () => {
  let component: BreadcrumbComponent;
  let fixture: ComponentFixture<BreadcrumbComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      imports: [ Ng2BreadcrumbModule.forRoot(), RouterTestingModule ],
      declarations: [ BreadcrumbComponent ],
      providers: [ AssetService, LocationService, BreadcrumbService ]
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
