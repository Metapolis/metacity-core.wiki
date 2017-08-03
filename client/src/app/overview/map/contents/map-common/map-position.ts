import { Coordinate } from "./coordinate";

export class MapPosition {
  public topLeft: Coordinate;
  public bottomRight: Coordinate;

  constructor(topLeft: Coordinate, bottomRight: Coordinate) {
    this.topLeft = topLeft;
    this.bottomRight = bottomRight;
  }

  public splitFour(): MapPosition[] {
    const midLattitude: number = this.divide(this.topLeft.latitude, this.bottomRight.latitude);
    const midLongitude: number = this.divide(this.bottomRight.longitude, this.topLeft.longitude);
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

  private divide(low: number, high: number): number {
    const two: number = 2;
    return low + (high - low) / two;
  }

  public isIn(reference: MapPosition): boolean {
    return reference.topLeft.isNorthWestOf(this.topLeft) && this.bottomRight.isNorthWestOf(reference.bottomRight);
  }

  public getMissingAreas(target: MapPosition): MapPosition[] {
    const result: MapPosition[] = [];
    let newTopLeft: Coordinate;
    let newBottowRight: Coordinate;
    // We will add new sqare from north to south and then from west to east
    // is the new sqare begining over our area ?
    if (target.topLeft.isNorthOf(this.topLeft)) {
      newTopLeft = new Coordinate(target.topLeft.latitude, this.topLeft.longitude);
      newBottowRight = new Coordinate(this.topLeft.latitude, this.bottomRight.longitude);
      result.push(new MapPosition(newTopLeft, newBottowRight));
    }
    // is the new sqare ending bellow our area ?
    if (this.bottomRight.isNorthOf(target.bottomRight)) {
      newTopLeft = new Coordinate(this.bottomRight.latitude, this.topLeft.longitude);
      newBottowRight = new Coordinate(target.bottomRight.latitude, this.bottomRight.longitude);
      result.push(new MapPosition(newTopLeft, newBottowRight));
    }
    // is the new sqare left our area ?
    if (this.topLeft.isEastOf(target.topLeft)) {
      newTopLeft = new Coordinate(this.topLeft.getMaxLattitude(target.topLeft), target.topLeft.longitude);
      newBottowRight = new Coordinate(this.bottomRight.getMinLattitude(target.bottomRight), this.topLeft.longitude);
      result.push(new MapPosition(newTopLeft, newBottowRight));
    }
    // is the new sqare right of our area ?
    if (target.bottomRight.isEastOf(this.bottomRight)) {
      newTopLeft = new Coordinate(this.topLeft.getMaxLattitude(target.topLeft), this.bottomRight.longitude);
      newBottowRight = new Coordinate(this.bottomRight.getMinLattitude(target.bottomRight), target.bottomRight.longitude);
      result.push(new MapPosition(newTopLeft, newBottowRight));
    }
    return result;
  }

  public extendWith(newArea: MapPosition) {
    if (newArea.topLeft.isNorthWestOf(this.topLeft) && this.topLeft.isNorthWestOf(newArea.bottomRight)) {
      this.topLeft = newArea.topLeft;
    }
    if (this.bottomRight.isNorthWestOf(newArea.bottomRight) && newArea.topLeft.isNorthWestOf(this.bottomRight)) {
      this.bottomRight = newArea.bottomRight;
    }
  }

  public toSerializedString(): string {
    return "[[" + this.topLeft.latitude + "|" + this.topLeft.longitude + "]|["
      + this.bottomRight.latitude + "|" + this.bottomRight.longitude + "]]";
  }

}
;
