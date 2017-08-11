import { Injectable } from "@angular/core";
import { LocationService } from "./location.service";
import { Image } from "../common/image";

@Injectable()
export class AssetService {

  public whiteLogo: Image = new Image("../assets/img/metaCityBlanc.svg", "metacity small logo");
  public homeIcon: Image = new Image("../assets/img/home.svg", "Home icon");
  public metacityLogo: Image = new Image("../assets/img/metaCity.svg", "metacity logo");
  public thematiques: Image = new Image("../assets/img/thematiquesimg.jpg", "metacity logo");
  public victimes: Image = new Image("../assets/img/victimes.png", "victimes");
  public wordCloud: Image = new Image("../assets/img/wordcloud.svg", "word cloud ");
  public presidentMap: Image = new Image("../assets/img/president_map.png", "");
  public presidentGraph: Image = new Image("../assets/img/president_graph.png", "");
  public legendGraph: Image = new Image("../assets/img/legend_graph.png", "");
  public home: Image = new Image("../assets/img/home.svg", "");
  public code: Image = new Image("../assets/img/code.svg", "");
  public search: Image = new Image("../assets/img/search.svg", "");
  public worldwide: Image = new Image("../assets/img/worldwide.svg", "");
  public world: Image = new Image("../assets/img/monde.png", "image statique Monde");

  constructor(private locationService: LocationService) { }

  public locationLogo(): Image {
    return new Image("../assets/img/logo_" + this.locationService.getCurrentLocationKey().toLowerCase() + ".png", "logo de " + this.locationService.getCurrentLocationKey().toLowerCase());
  }

  public accidentsCarte(): Image {
    return new Image("../assets/img/accidents_carte_" + this.locationService.getCurrentLocationKey().toLowerCase() + ".png", "accidents de " + this.locationService.getCurrentLocationKey().toLowerCase());
  }
}
