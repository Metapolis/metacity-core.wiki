import { Injectable } from "@angular/core";
import { LocationService } from "./location.service";
import { Image } from "../common/image";

/**
 * Contains method to perform getter of assets
 *
 * TODO UNIFORMISATION (Soit des getter soit des publics mais pas les deux, les getter semble plus fonctionnels ici)
 * TODO Les SVG ne sont pas des Images référence à la pull request #1
 */
@Injectable()
export class AssetService {

  /**
   * White logo
   *
   * @type {Image}
   */
  public whiteLogo: Image = new Image("../assets/img/metaCityBlanc.svg", "metacity small logo");

  /**
   * Home icon
   *
   * @type {Image}
   */
  public homeIcon: Image = new Image("../assets/img/home.svg", "Home icon");

  /**
   * Metacity logo
   * @type {Image}
   */
  public metacityLogo: Image = new Image("../assets/img/metaCity.svg", "metacity logo");

  /**
   * Thematics
   *
   * @type {Image}
   */
  public thematicsGraph: Image = new Image("../assets/img/thematiquesimg.jpg", "metacity logo");

  /**
   * Luminosity during accidents (preview)
   *
   * @type {Image}
   */
  public luminosityGraph: Image = new Image("../assets/img/luminosityGraph.png", "luminosityGraph");

  /**
   * Word cloud
   *
   * @type {Image}
   */
  public wordCloud: Image = new Image("../assets/img/wordcloud.svg", "word cloud ");

  /**
   * President map
   *
   * @type {Image}
   */
  public presidentMap: Image = new Image("../assets/img/president_map.png", "");

  /**
   * President graph
   * @type {Image}
   */
  public presidentGraph: Image = new Image("../assets/img/president_graph.png", "");

  /**
   * Legend graph (unused ?)
   * @type {Image}
   */
  public legendGraph: Image = new Image("../assets/img/legend_graph.png", "");

  /**
   * Home icon
   *
   * @type {Image}
   */
  public home: Image = new Image("../assets/img/home.svg", "");

  /**
   * Code icon
   *
   * @type {Image}
   */
  public code: Image = new Image("../assets/img/code.svg", "");

  /**
   * Search icon
   *
   * @type {Image}
   */
  public search: Image = new Image("../assets/img/search.svg", "");

  /**
   * Worldwide icon
   *
   * @type {Image}
   */
  public worldwide: Image = new Image("../assets/img/worldwide.svg", "");

  /**
   *
   * @type {Image}
   */
  public world: Image = new Image("../assets/img/monde.png", "image statique Monde");

  /**
   * Constructor
   *
   * @param locationService Location temporary service to determine what collectivity is selected
   */
  constructor(private locationService: LocationService) { }

  public getLocationLogo(): Image {
    return new Image("../assets/img/logo_" + this.locationService.getCurrentLocationKey().toLowerCase() + ".png", "logo de " + this.locationService.getCurrentLocationKey().toLowerCase());
  }

  public getAccidentsMap(): Image {
    return new Image("../assets/img/accidents_carte_" + this.locationService.getCurrentLocationKey().toLowerCase() + ".png", "accidents de " + this.locationService.getCurrentLocationKey().toLowerCase());
  }
}
