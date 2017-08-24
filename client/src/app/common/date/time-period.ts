/**
 * Deal with time period
 * @param  {Date}   first The first date of the period
 * @param  {Date}   last  Second date
 */
export class TimePeriod {
  private firstDate: Date;
  private lastDate: Date;

  constructor(first: Date, last: Date) {
    // Make sure the first is really the first date (intervert if not)
    if (first.getTime() > last.getTime()) {
      this.firstDate = last;
      this.lastDate = first;
    } else {
      this.firstDate = first;
      this.lastDate = last;
    }
  }

  /**
   * Get duration in absolute value of the two date
   * @return {number} Number of millisecond between the dates
   */
  public getDuration(): number {
    return this.lastDate.getTime() - this.firstDate.getTime();
  };

  /**
   * Return the date as defined in metacity API with the real first date first
   * @return {string} the string ex : date1|date2
   */
  public toUrlString(): string {
    return this.firstDate.toISOString() + "|" + this.lastDate.toISOString();
  }
}
