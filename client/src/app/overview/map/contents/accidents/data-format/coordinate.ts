export class Coordinate {
  public latitude: number;
  public longitude: number;

  constructor(latitude: number, longitude: number ) {
    this.latitude = latitude;
    this.longitude = longitude;
  }

  public isNorthOf(reference: Coordinate): boolean {
    return this.latitude > reference.latitude;
  }

  public isEastOf(reference: Coordinate): boolean {
    return this.longitude > reference.longitude;
  }

  public isNorthWestOf(reference: Coordinate): boolean {
    return this.latitude >= reference.latitude && this.longitude <= reference.longitude;
  }

  public getMaxLattitude(reference: Coordinate): number {
    if (reference.latitude > this.latitude) {
      return reference.latitude;
    } else {
      return this.latitude;
    }
  }

  public getMinLattitude(reference: Coordinate): number {
    if (reference.latitude > this.latitude) {
      return this.latitude;
    } else {
      return reference.latitude;
    }
  }
}
