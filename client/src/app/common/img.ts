/**
 * Describe an image with link and alternative text
 * @param  {string} src link to the ressource
 * @param  {string} alt alternative text for html
 */
export class Img {
  public src: string;
  public alt: string;

  constructor(src: string, alt: string) {
    this.src = src;
    this.alt = alt;
  }
}
