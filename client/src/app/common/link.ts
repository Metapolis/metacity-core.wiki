/**
 * Store link data
 */
export class Link {

  /**
   * Link's source (URL)
   */
  public src: string;

  /**
   * Text front of the link
   */
  public text: string;

  /**
   * Create a new link
   * @param  {string} src  the target of the link
   * @param  {string} text the text showed in html
   */
  constructor(src: string, text: string) {
    this.src = src;
    this.text = text;
  }
}
