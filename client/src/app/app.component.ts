import { Component } from "@angular/core";
import { TranslateService } from "@ngx-translate/core";

import {routerTransition} from "./common/router.animation";

@Component({
  selector: "app-root",
  animations: [ routerTransition ],
  templateUrl: "./app.component.html",
  styleUrls: ["./app.component.scss"],
})
export class AppComponent {
  constructor(private translate: TranslateService) {
    translate.addLangs(["en", "fr"]);
    // this language will be used as a fallback when a translation isn't found in the current language
    translate.setDefaultLang("fr");
    // the lang to use, if the lang isn't available, it will use the current loader to get them
    const browserLang = translate.getBrowserLang();
    translate.use(browserLang.match(/en|fr/) ? browserLang : "en");
  }
  public getState(outlet) {
    return outlet.activatedRouteData.state;
  }
}
