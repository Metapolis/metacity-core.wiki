/** Interface to store basic information on dataset type available on the datastack */
export interface Dataset {
  /** name of the dataset used */
  title: string;
  /** metadata with update date, number of downloads and tags */
  content: string;
}
