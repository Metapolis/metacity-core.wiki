/**
 * Constants for the requests of map centric data and the display of a map
 */
export class MapConf {
  /**
   * Size of maximum hits requested to ElasticSearch
   */
  public ELASTIC_LIMIT: number = 10000;
  /**
   * Number of hits per split, used to make sub requests
   */
  public SUB_REQUEST_LIMIT: number = 1000;
  /**
   * Icon size of a marker on a map
   */
  public ICON_SIZE: number = 50;
  /**
   * Offset to draw the marker asset from its origin in px
   */
  public ICON_OFFSET: number = 25;
  /**
   * Path to the marker image asset used on the map
   */
  public ICON_URL: string = "assets/markers.png";
  }
