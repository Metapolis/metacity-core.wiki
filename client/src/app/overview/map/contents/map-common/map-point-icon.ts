export class MapPointIcon {
  public icon: L.Icon;

  constructor(ICON_SIZE: number, ICON_OFFSET: number, ICON_URL: string) {
    this.setIcon(ICON_SIZE, ICON_OFFSET, ICON_URL);
  }

  public setIcon(ICON_SIZE: number, ICON_OFFSET: number, ICON_URL: string): void {
    this.icon = L.icon({
        iconSize: [ICON_SIZE, ICON_SIZE],
        iconAnchor: [ICON_OFFSET, ICON_OFFSET],
        iconUrl: ICON_URL
      });
  }
}
