export class ChartConf {

  // Common Chart

  public ELASTIC_LIMIT: number = 10000;
  public SUB_REQUEST_LIMIT: number = 1000;

  // Tweeter Chart
  /**
   * Default date as ISO 8601from which we will begin to fetch tweet if not specified.
   * @type {string}
   */
  public BEGIN_OF_TIMES_TWEETS: string = "2006-03-21T00:00:00Z";

  }
