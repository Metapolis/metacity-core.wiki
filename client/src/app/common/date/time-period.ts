export class TimePeriod {
  private firstDate: Date;
  private lastDate: Date;

  constructor(first: Date, last: Date) {
    if (first.getTime() > last.getTime()) {
      this.firstDate = last;
      this.lastDate = first;
    } else {
      this.firstDate = first;
      this.lastDate = last;
    }
  }

  public getDuration(): number {
    return Math.abs(this.lastDate.getTime() - this.firstDate.getTime());
  };
  public toUrlString(): string {
    return this.firstDate.toISOString() + "|" + this.lastDate.toISOString();
  }
}
