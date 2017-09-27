import { Injectable } from "@angular/core";

import { Link } from "./../common/link";
import { OFFLINENAVLINKS } from "./mock-navlinks/offline-mock-navlinks";
import { ONLINENAVLINKS } from "./mock-navlinks/online-mock-navlinks";

/**
 * Service to generate links in the header navbar
 */
@Injectable()
export class MenuService {
  /**
   * Default constructor
   */
  constructor() { }
  /**
   * Get the list of links for the header navbar
   * @return {Promise<Link[]>}
   */
  public async getHeaderNavlinks(): Promise<Link[]> {
    return Promise.resolve(ONLINENAVLINKS);
  }
}
