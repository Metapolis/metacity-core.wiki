/** base interface for leaflet map */
export interface MapContentInterface {
  /** event fired when leaflet map ready */
  onMapReady(map: L.Map);
}
