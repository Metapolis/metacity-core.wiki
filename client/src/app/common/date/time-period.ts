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

  public splitPeriod(): TimePeriod[] {
    // console.log(this.firstDate.toISOString());
    // console.log(this.firstDate);
    const two = 2; // for my loving linter
    const middleDate: Date = new Date((this.firstDate.getTime() + this.lastDate.getTime()) / two);
    // console.log(middleDate.toISOString());
    // console.log([new TimePeriod(this.firstDate, middleDate), new TimePeriod(middleDate, this.lastDate)]);
    // console.log(this.firstDate.toISOString());
    return [new TimePeriod(this.firstDate, middleDate), new TimePeriod(middleDate, this.lastDate)];
  }
}
