export class RequestForm {
  public path: string;
  public mustParams: Map<string, string[]>;
  public shouldParams: Map<string, string[]>;

  constructor(path: string, mustParams: Map<string, string[]>, shouldParams: Map<string, string[]> = new Map<string, string[]>()) {
    this.path = path;
    this.mustParams = mustParams;
    this.shouldParams = shouldParams;
  }
}
