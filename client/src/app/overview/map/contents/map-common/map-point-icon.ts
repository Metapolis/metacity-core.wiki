/** Custom marker icon for the map */
export class MapPointIcon {
  /** icon asset used for markers */
  public icon: L.Icon;

  /**
   * constructor
   * @param ICON_SIZE size of the icon in px
   * @param ICON_OFFSET icon offset from topleft origin
   * @param ICON_URL path to image asset
   */
  constructor(ICON_SIZE: number, ICON_OFFSET: number, ICON_URL: string) {
    this.setIcon(ICON_SIZE, ICON_OFFSET, ICON_URL);
  }

  /**
   * setIcon
   * @param ICON_SIZE size of the icon in px
   * @param ICON_OFFSET icon offset from topleft origin
   * @param ICON_URL path to image asset
   */
  public setIcon(ICON_SIZE: number, ICON_OFFSET: number, ICON_URL: string): void {
    this.icon = L.icon({
      iconSize: [ICON_SIZE, ICON_SIZE],
      iconAnchor: [ICON_OFFSET, ICON_OFFSET],
      iconUrl: ICON_URL
    });
  }
}
