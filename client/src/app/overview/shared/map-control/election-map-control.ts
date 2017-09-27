import { ElectionMapContent } from "../../map/contents/election-map-content";

/** ElectionMapControl control which map to display based on the settings selected by the user */
export class ElectionMapControl {
  /** draw the presidential election map */
  private electionMap: ElectionMapContent;
  /** name of the presidential election + round as election-YYYY/[0-9] */
  private roundFilter: string;
  /** filter per candidate to the presidential election */
  private candidateFilter: string;
  /** path to mock resources */
  private mockDataPath: string;
  /** path to file with presidential election results */
  private electionDataPath: string;
  /** path to file with polling station */
  private pollingStationPath: string;

  /**
   * Constructor with parameters
   * @param electionMap draw the presidential election map
   */
  constructor(electionMap: ElectionMapContent) {
    this.electionMap = electionMap;
    this.mockDataPath = "assets/mock-data/";
    this.setRoundFilter("election-2012/1");
  }

  /** generate path to resource based on the selected roundFilter */
  public pathCreator() {
    const arr = this.roundFilter.split("/");
    this.electionDataPath = this.mockDataPath + arr[0] + "-" + arr[1] + "-" + "winner" + ".json";
    this.pollingStationPath = this.mockDataPath + "polling-station-la-rochelle" + ".geojson";
  }

  /**
   * getRoundFilter get roundFilter
   * @return {string}
   */
  public getRoundFilter(): string {
    return this.roundFilter;
  }

  /**
   * setRoundFilter and refresh associated data
   * @param roundFilter name of the presidential election + round as election-YYYY/[0-9]
   */
  public setRoundFilter(roundFilter: string) {
    this.roundFilter = roundFilter;
    this.pathCreator();
    this.electionMap.setData(this.pollingStationPath, this.electionDataPath);
    this.electionMap.draw();
  }
}
