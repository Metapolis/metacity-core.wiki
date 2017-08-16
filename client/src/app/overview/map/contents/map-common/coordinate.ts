/**
 * store a point on a map
 */
export class Coordinate {

  /**
   * Coordinate's latitude
   */
  public latitude: number;

  /**
   * Coordinate's longitude
   */
  public longitude: number;

  /**
   * Constructor
   *
   * @param  {number} latitude  coordinate's latitude
   * @param  {number} longitude coordinate's longitude
   */
  constructor(latitude: number, longitude: number ) {
    this.latitude = latitude;
    this.longitude = longitude;
  }

  /**
   * take another point and answer if we are north of this point or not
   * @param  {Coordinate} reference the other point
   * @return {boolean}              True we are north of the other point, false otherwise event if equal
   */
  public isNorthOf(reference: Coordinate): boolean {
    return this.latitude > reference.latitude;
  }

  /**
   * take another point and answer if we are east of this point or not
   * @param  {Coordinate} reference the other point
   * @return {boolean}              True we are east of the other point, false otherwise event if equal
   */
  public isEastOf(reference: Coordinate): boolean {
    return this.longitude > reference.longitude;
  }

  /**
   * are we in the north weast zone of the other point ?
   * @param  {Coordinate} reference the other point
   * @return {boolean}              Yes if we are or we are at the same level false elsewise
   */
  public isNorthWestOf(reference: Coordinate): boolean {
    return this.latitude >= reference.latitude && this.longitude <= reference.longitude;
  }

  /**
   * max latitude of two points
   * @param  {Coordinate} reference the other point
   * @return {number}               the latitude
   */
  public getMaxLattitude(reference: Coordinate): number {
    if (reference.latitude > this.latitude) {
      return reference.latitude;
    } else {
      return this.latitude;
    }
  }

  /**
   * min latitude between two point
   * @param  {Coordinate} reference the other point
   * @return {number}               the latitude
   */
  public getMinLattitude(reference: Coordinate): number {
    if (reference.latitude > this.latitude) {
      return this.latitude;
    } else {
      return reference.latitude;
    }
  }
}
