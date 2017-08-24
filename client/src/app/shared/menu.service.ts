import { Injectable } from "@angular/core";

import { Link } from "./../common/link";
import { OFFLINENAVLINKS } from "./mock-navlinks/offline-mock-navlinks";
import { ONLINENAVLINKS } from "./mock-navlinks/online-mock-navlinks";

@Injectable()
export class MenuService {
  // private connexionState: boolean;

  constructor() { }

  public async getHeaderNavlinks(): Promise<Link[]> {
    // await this.getConnexionState();
    // if (!this.connexionState) {
    //   return Promise.resolve(OFFLINENAVLINKS);
    // }
    // if (this.connexionState) {
    //   return Promise.resolve(ONLINENAVLINKS);
    // }
    return Promise.resolve(OFFLINENAVLINKS);
  }

  // private async getConnexionState() {
  //   this.connexionState = await this.connexionService.getConnexionState();
  // }
}
