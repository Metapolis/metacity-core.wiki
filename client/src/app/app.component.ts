import { Component, OnInit } from '@angular/core';

import { OverviewDisplayService } from './shared/overview-display.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
})
export class AppComponent implements OnInit {
  showHeaderAndFooter: boolean;
  constructor(private overviewdisplayservice: OverviewDisplayService) {
    this.setShowHeaderAndFooter();
    //this.showHeaderAndFooter = false;
  }
  ngOnInit() {
    this.resetDisplayHeader();
    //this.setShowHeaderAndFooter();
  }

  setShowHeaderAndFooter(): void {
    //this.showHeaderAndFooter = await this.overviewdisplayservice.getDisplayHeader();
    this.showHeaderAndFooter = this.overviewdisplayservice.getDisplayHeader();
  }

  resetDisplayHeader() {
    this.overviewdisplayservice.setDisplayHeader(true);
  }
}
