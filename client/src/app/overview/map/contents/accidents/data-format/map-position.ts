import { Coordinate } from "./coordinate";

export class MapPosition {
  public topLeft: Coordinate;
  public bottomRight: Coordinate;

  constructor(topLeft: Coordinate, bottomRight: Coordinate) {
    this.topLeft = topLeft,
      this.bottomRight = bottomRight;
  }

  public splitfour(): MapPosition[] {
    const midLattitude: number = this.divide(this.topLeft.latitude, this.bottomRight.latitude);
    const midLongitude: number = this.divide(this.bottomRight.longitude, this.topLeft.longitude);
    const center: Coordinate =  new Coordinate(midLattitude, midLongitude);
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
};
