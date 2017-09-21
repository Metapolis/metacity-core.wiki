/**
 * Card holds a title + link for material design html card
 */
export interface Card {
  /**
   * Heading of the card 
   */
  title: string;
  /**
   * Footer with action
   */
  link: {
    /**
     * source of the link
     */
    src: string;
    /**
     * text of the link
     */
    text: string;
  };
}
