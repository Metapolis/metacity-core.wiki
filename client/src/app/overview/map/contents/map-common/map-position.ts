import { Coordinate } from "./coordinate";

/**
 * Manage a set of coordinate to describe a map area
 */
export class MapPosition {

  /**
   * Map top left coordinate
   */
  public topLeft: Coordinate;

  /**
   * Map bottom right coordinate
   */
  public bottomRight: Coordinate;

  /**
   * Constructor
   *
   * @param  {Coordinate} topLeft     top left of the area (also north west)
   * @param  {Coordinate} bottomRight bottom right of the area (also south east)
   */
  constructor(topLeft: Coordinate, bottomRight: Coordinate) {
    this.topLeft = topLeft;
    this.bottomRight = bottomRight;
  }

  /**
   * Split the area in four part and get it back in a list
   * @return {MapPosition[]} list of map position with the four part as top left, to right, bottom left, bottom right
   */
  public splitFour(): MapPosition[] {
    const midLattitude: number = this.average(this.topLeft.latitude, this.bottomRight.latitude);
    const midLongitude: number = this.average(this.bottomRight.longitude, this.topLeft.longitude);
    const center: Coordinate = new Coordinate(midLattitude, midLongitude);
    return [
      new MapPosition(this.topLeft, center),
      new MapPosition(new Coordinate(this.topLeft.latitude, midLongitude),
        new Coordinate(midLattitude, this.bottomRight.longitude)),
      new MapPosition(new Coordinate(midLattitude, this.topLeft.longitude),
        new Coordinate(this.bottomRight.latitude, midLongitude)),
      new MapPosition(center, this.bottomRight)
    ];
  }

  /**
   * Average give the middle point of two points on a line, very usefull to split our areas
   * @param  {number} first  the first position
   * @param  {number} second the second position
   * @return {number}        the middle point or average
   */
  private average(first: number, second: number): number {
    const two: number = 2; // you, crazy linter :-)
    return (second + first) / two;
  }

  /**
   * Is the area set in parameter in or out our current area ?
   * @param  {MapPosition} referentialMap the area to be compared whith
   * @return {boolean}                    result is true or false
   */
  public isIn(referentialMap: MapPosition): boolean {
    return referentialMap.topLeft.isNorthWestOf(this.topLeft) && this.bottomRight.isNorthWestOf(referentialMap.bottomRight);
  }

  /**
   * retrurn all the areas which are outside our area
   * @param  {MapPosition}   target the area which should be bigger than ours
   * @return {MapPosition[]}        list of areas which are supposed to be returned
   */
  public getMissingAreas(target: MapPosition): MapPosition[] {
    const result: MapPosition[] = [];
    let newTopLeft: Coordinate;
    let newBottowRight: Coordinate;
    // We will add new square from north to south and then from west to east
    // is the new square begining over our area ?
    if (target.topLeft.isNorthOf(this.topLeft)) {
      newTopLeft = new Coordinate(target.topLeft.latitude, this.topLeft.longitude);
      newBottowRight = new Coordinate(this.topLeft.latitude, this.bottomRight.longitude);
      result.push(new MapPosition(newTopLeft, newBottowRight));
    }
    // is the new square ending bellow our area ?
    if (this.bottomRight.isNorthOf(target.bottomRight)) {
      newTopLeft = new Coordinate(this.bottomRight.latitude, this.topLeft.longitude);
      newBottowRight = new Coordinate(target.bottomRight.latitude, this.bottomRight.longitude);
      result.push(new MapPosition(newTopLeft, newBottowRight));
    }
    // is the new square left our area ?
    if (this.topLeft.isEastOf(target.topLeft)) {
      newTopLeft = new Coordinate(this.topLeft.getMaxLattitude(target.topLeft), target.topLeft.longitude);
      newBottowRight = new Coordinate(this.bottomRight.getMinLattitude(target.bottomRight), this.topLeft.longitude);
      result.push(new MapPosition(newTopLeft, newBottowRight));
    }
    // is the new square right of our area ?
    if (target.bottomRight.isEastOf(this.bottomRight)) {
      newTopLeft = new Coordinate(this.topLeft.getMaxLattitude(target.topLeft), this.bottomRight.longitude);
      newBottowRight = new Coordinate(this.bottomRight.getMinLattitude(target.bottomRight), target.bottomRight.longitude);
      result.push(new MapPosition(newTopLeft, newBottowRight));
    }
    return result;
  }

  /**
   * Enlarge your area
   * @param {MapPosition} newArea the area to be added
   */
  public extendWith(newArea: MapPosition): void {
    if (newArea.topLeft.isNorthWestOf(this.topLeft) && this.topLeft.isNorthWestOf(newArea.bottomRight)) {
      this.topLeft = newArea.topLeft;
    }
    if (this.bottomRight.isNorthWestOf(newArea.bottomRight) && newArea.topLeft.isNorthWestOf(this.bottomRight)) {
      this.bottomRight = newArea.bottomRight;
    }
  }

  /**
   * In case an URL for this area is needed you can get it here as the API doc request
   * @return {string} the string as requested in API
   */
  public toSerializedString(): string {
    return "[[" + this.topLeft.latitude + "|" + this.topLeft.longitude + "]|["
      + this.bottomRight.latitude + "|" + this.bottomRight.longitude + "]]";
  }

}
;
