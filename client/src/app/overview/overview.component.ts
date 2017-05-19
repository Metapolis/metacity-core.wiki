import { Component, OnInit } from '@angular/core';

import { OverviewDisplayService } from '../shared/overview-display.service';

@Component({
  selector: 'app-overview',
  templateUrl: './overview.component.html',
})
export class OverviewComponent {
  constructor(private overviewdisplayservice: OverviewDisplayService) { }
  ngOnInit() {
    this.removeHeaderAndFooter();
  }

  removeHeaderAndFooter() {
    this.overviewdisplayservice.setDisplayHeader(false);
  }
}
