/**
 * Créate a new link
 * @param  {string} src  the target of the link
 * @param  {string} text the text showed in html
 */
export class Link {
  public src: string;
  public text: string;

  constructor(src: string, text: string) {
    this.src = src;
    this.text = text;
  }
}
