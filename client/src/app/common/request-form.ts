/**
 * Form to send query to the API server
 */
export class RequestForm {
  /**
   * Path to the API request
   * @returns {string}
   */
  public path: string;
  /**
   * List of mandatory parameters with values as ?param=value&param2=value
   * @returns {Map<string, string[]>}
   */
  public mustParams: Map<string, string[]>;
  /**
   * List of optionnal parameters with values as ?param=value;&param2=value;
   * @returns {Map<string, string[]>}
   */
  public shouldParams: Map<string, string[]>;

  /**
   * Constructor with parameters
   * @param path Path to the API request
   * @param mustParams List of mandatory parameters with values as ?param=value&param2=value
   * @param shouldParams List of optionnal parameters with values as ?param=value;&param2=value;
   * @returns {void}
   */
  constructor(path: string, mustParams: Map<string, string[]>, shouldParams: Map<string, string[]> = new Map<string, string[]>()) {
    this.path = path;
    this.mustParams = mustParams;
    this.shouldParams = shouldParams;
  }
}
