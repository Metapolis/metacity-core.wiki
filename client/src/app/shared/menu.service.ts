import { Injectable } from "@angular/core";

import { Link } from "./../common/link";
import { OFFLINENAVLINKS } from "./mock-navlinks/offline-mock-navlinks";
import { ONLINENAVLINKS } from "./mock-navlinks/online-mock-navlinks";

@Injectable()
export class MenuService {
  constructor() { }

  public async getHeaderNavlinks(): Promise<Link[]> {
    return Promise.resolve(ONLINENAVLINKS);
  }
}
