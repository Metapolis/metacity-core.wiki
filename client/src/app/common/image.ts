/**
 * Describe an image with link and alternative text
 */
export class Image {

  /**
   * Image's source (path)
   */
  public src: string;

  /**
   * Image's alternative text
   */
  public alt: string;

/**
 * Create an Image
 * @param  {string} src link to the ressource
 * @param  {string} alt alternative text for html
 */
  constructor(src: string, alt: string) {
    this.src = src;
    this.alt = alt;
  }
}
