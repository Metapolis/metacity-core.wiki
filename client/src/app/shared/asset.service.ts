import { Injectable } from "@angular/core";
import { LocationService } from "./location.service";
import { Img } from "../common/img";

@Injectable()
export class AssetService {

  public whiteLogo: Img = new Img("../assets/img/metaCityBlanc.svg", "metacity small logo");
  public homeIcon: Img = new Img("../assets/img/home.svg", "Home icon");
  public metacityLogo: Img = new Img("../assets/img/metaCity.svg", "metacity logo");
  public thematiques: Img = new Img("../assets/img/thematiquesimg.jpg", "metacity logo");
  public victimes: Img = new Img("../assets/img/victimes.png", "victimes");
  public wordCloud: Img = new Img("../assets/img/wordcloud.svg", "word cloud ");
  public presidentMap: Img = new Img("../assets/img/president_map.png", "");
  public presidentGraph: Img = new Img("../assets/img/president_graph.png", "");
  public legendGraph: Img = new Img("../assets/img/legend_graph.png", "");
  public home: Img = new Img("../assets/img/home.svg", "");
  public code: Img = new Img("../assets/img/code.svg", "");
  public search: Img = new Img("../assets/img/search.svg", "");
  public worldwide: Img = new Img("../assets/img/worldwide.svg", "");
  public world: Img = new Img("../assets/img/monde.png", "image statique Monde");

  constructor(private locationService: LocationService) { }

  public locationLogo(): Img {
    return new Img("../assets/img/logo_" + this.locationService.getCurrentLocationKey().toLowerCase() + ".png", "logo de " + this.locationService.getCurrentLocationKey().toLowerCase());
  }

  public accidentsCarte(): Img {
    return new Img("../assets/img/accidents_carte_" + this.locationService.getCurrentLocationKey().toLowerCase() + ".png", "accidents de " + this.locationService.getCurrentLocationKey().toLowerCase());
  }
}
