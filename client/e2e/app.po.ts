import { browser, element, by } from "protractor";

/** Describe home page to E2E for testing purpose */
export class ClientPage {
  /** Navigate to the home page of the app */
  public navigateTo() {
    return browser.get("/");
  }

  /** Get the home page heading element reference */
  public getParagraphText() {
    return element(by.css("app-root h1")).getText();
  }
}
