import { async, ComponentFixture, TestBed } from "@angular/core/testing";

import { UsedDataComponent } from "./used-data.component";

import {  TranslateModule, TranslateService } from "@ngx-translate/core";

describe("UsedDataComponent", () => {
  let component: UsedDataComponent;
  let fixture: ComponentFixture<UsedDataComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ UsedDataComponent ],
      providers: [TranslateService],
      imports: [TranslateModule.forRoot()]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(UsedDataComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should be created", () => {
    expect(component).toBeTruthy();
  });
});
