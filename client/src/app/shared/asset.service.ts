import { Injectable } from "@angular/core";
import { LocationService } from "./location.service";
import { Image } from "../common/image";

/**
 * Contains method to perform getter of assets
 * TODO UNIFORMISATION (Soit des getter soit des publics mais pas les deux, les getter semble plus fonctionnels ici)
 * TODO Les SVG ne sont pas des Images référence à la pull request #1
 */
@Injectable()
/**
 * Contains method to perform getter of assets
 */
export class AssetService {

  /**
   * White logo
   * @type {Image}
   */
  public whiteLogo: Image = new Image("../assets/img/metaCityWhite.svg", "metacity small logo");

  /**
   * Metacity logo
   * @type {Image}
   */
  public metacityLogo: Image = new Image("../assets/img/metaCity.svg", "metacity logo");

  /**
   * Thematics
   * @type {Image}
   */
  public thematicsGraph: Image = new Image("../assets/img/thematiquesimg.jpg", "thematics");

  /**
   * luminosityGraph
   * @type {Image}
   */
  public luminosityGraph: Image = new Image("../assets/img/luminosityGraph.png", "luminosity Graph");

  /**
   * Word cloud
   * @type {Image}
   */
  public wordCloud: Image = new Image("../assets/img/wordcloud.svg", "word cloud");

  /**
   * President map
   * @type {Image}
   */
  public presidentMap: Image = new Image("../assets/img/president_map.png", "presidential map");

  /**
   * President graph
   * @type {Image}
   */
  public presidentGraph: Image = new Image("../assets/img/president_graph.png", "presidential graph");

  /**
   * Home icon
   * @type {Image}
   */
  public home: Image = new Image("../assets/img/home.svg", "home minimalist design");

  /**
   * Code icon
   * @type {Image}
   */
  public code: Image = new Image("../assets/img/code.svg", "html closed brackets");

  /**
   * Search icon
   * @type {Image}
   */
  public search: Image = new Image("../assets/img/search.svg", "");

  /**
   * Worldwide icon
   * @type {Image}
   */
  public worldwide: Image = new Image("../assets/img/worldwide.svg", "");

  /**
   * World cloud with theme keywords
   * @type {Image}
   */
  public world: Image = new Image("../assets/img/monde.png", "World cloud with theme keywords");

  /**
   * Constructor
   * @param locationService Location temporary service to determine what collectivity is selected
   */
  constructor(private locationService: LocationService) { }

  /**
   * Get a logo depending on the location set by LocationService
   * @type {Image}
   */
  public getLocationLogo(): Image {
    return new Image("../assets/img/logo_" + this.locationService.getCurrentLocationKey().toLowerCase() + ".png", "logo of " + this.locationService.getCurrentLocationKey().toLowerCase());
  }

  /**
   * Get a map preview depending on the location set by LocationService
   * @type {Image}
   */
  public getAccidentsMap(): Image {
    return new Image("../assets/img/accidents_carte_" + this.locationService.getCurrentLocationKey().toLowerCase() + ".png", "accidents at " + this.locationService.getCurrentLocationKey().toLowerCase());
  }
}
