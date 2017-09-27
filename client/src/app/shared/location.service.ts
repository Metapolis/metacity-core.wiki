import { Injectable } from "@angular/core";
import { LA_ROCHELLE } from "./mock-location/la-rochelle-mock-location";
import { BORDEAUX } from "./mock-location/bordeaux-mock-location";
import * as L from "leaflet";

/**
 * Location location of current user
 */
export interface Location {
  /** Name of the selected location, used in titles and menus */
  name: string;
  /** GPS coordinates of the Location */
  gpsCoordinates: {
    /** GPS coordinates of the center of an entity, for example the center of a city */
    center: L.LatLng,
    /** Nominatim OpenStreetMap relation ID */
    relation?: number
  };
}

/**
 * Service to set the default location to be used for maps and customisation
 */
@Injectable()
export class LocationService {
  /** List of locations with Location Interface */
  private locations: Map<string, Location>;
  /** Key of the current Location */
  private currentLocationKey: string;
  /**
   * Default constructor
   */
  constructor() {
    this.locations = new Map<string, Location>();
    this.addLocation("LA_ROCHELLE", LA_ROCHELLE);
    this.addLocation("BORDEAUX", BORDEAUX);
    this.setCurrentLocationKey("LA_ROCHELLE");
  }

  /**
   * Get locations
   */
  public getLocations(): Map<string, Location> {
    return this.locations;
  }

 /**
  * Set locations
  * @param locations list of location with key and value
  */
  public setLocations(locations: Map<string, Location>): void {
    this.locations = locations;
  }

  /**
   * Get Location struct from the list of locations using an ID key
   * @param key ID Key of the 
   */
  public getLocation(key: string): Location {
    return this.locations.get(key);
  }

 /**
  * Add location to the list of locations
  * @param locationKey ID key of the location in UPPERCASE
  * @param location Location struct
  */
  public addLocation(locationKey: string, location: Location): void {
    this.locations.set(locationKey, location);
  }

  /**
   * Set the currentLocationKey
   * @param currentLocationKey ID of the selected location, name of the city in UPPERCASE
   */
  public setCurrentLocationKey(currentLocationKey: string): void {
    this.currentLocationKey = currentLocationKey;
  }

  /**
   * Get currentLocationKey
   */
  public getCurrentLocationKey(): string {
    return this.currentLocationKey;
  }

  /**
   * Get currentLocation
   */
  public getCurrentLocation(): Location {
    return this.getLocation(this.currentLocationKey);
  }

  /**
   * Get currentLocationName
   */
  public getCurrentLocationName(): string {
    return this.getCurrentLocation().name;
  }
}
