import { Component } from "@angular/core";
import { TranslateService } from "@ngx-translate/core";

/** Root Angular component */
@Component({
  selector: "app-root",
  templateUrl: "./app.component.html",
  styleUrls: ["./app.component.scss"],
})
export class AppComponent {
  /** Constructor with parameters, setup translation service */
  constructor(private translate: TranslateService) {
    translate.addLangs(["en", "fr"]);
    // this language will be used as a fallback when a translation isn't found in the current language
    translate.setDefaultLang("fr");
    // the lang to use, if the lang isn't available, it will use the current loader to get them
    const browserLang = translate.getBrowserLang();
    translate.use(browserLang.match(/en|fr/) ? browserLang : "en");
  }
}
