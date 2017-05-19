import { Injectable } from '@angular/core';

@Injectable()
export class OverviewDisplayService {
  displayHeader: boolean;
  constructor() {
    this.displayHeader = true;
  }
  setDisplayHeader(displayHeader: boolean): void {
    this.displayHeader = displayHeader;
  }
  getDisplayHeader(): boolean {
    return this.displayHeader;
  }
}
