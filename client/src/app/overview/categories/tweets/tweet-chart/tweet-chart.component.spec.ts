import { async, ComponentFixture, TestBed } from "@angular/core/testing";
import { RouterTestingModule } from "@angular/router/testing";
import { TranslateModule, TranslateService } from "@ngx-translate/core";

import { TweetChartComponent } from "./tweet-chart.component";
import { GenericNavPanelComponent } from "../../../nav-pannels/generic-nav-panel/generic-nav-panel.component";
import { TemplatesModule } from "../../../templates/templates.module";

import { AssetService } from "../../../../shared/asset.service";
import { LocationService } from "../../../../shared/location.service";
import { ChartsModule } from "../../../charts/charts.module";

describe("TweetChartComponent", () => {
  let component: TweetChartComponent;
  let fixture: ComponentFixture<TweetChartComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [TweetChartComponent, GenericNavPanelComponent],
      providers: [AssetService, LocationService, TranslateService],
      imports: [RouterTestingModule, TranslateModule.forRoot(), TemplatesModule, ChartsModule]
    })
      .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(TweetChartComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should be created", () => {
    expect(component).toBeTruthy();
  });
});
