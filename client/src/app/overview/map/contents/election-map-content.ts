import * as d3 from "d3-request";
import { MapContentInterface } from "./map-content-interface";

/** Number of polling centers */
const MAX_POLLING: number = 55;

/** Draw the result of the presidentials election */
export class ElectionMapContent implements MapContentInterface {

  /** path to file with presidential election results */
  private electionDataPath: string;
  /** path to file with polling station */
  private pollingStationPath: string;
  /** Candidate favorite color */
  private electionCandidateColors: {
    [candidate: string]: string
  } = {};
  /** Leaflet map  */
  private map: L.Map;

  /** Default Constructor */
  constructor() {
    this.electionCandidateColors["Hollande"] = "#f10d47";
    this.electionCandidateColors["Sarkozy"] = "#0080c5";
  }

/**
 * setData files to use to draw the presidential election
 * @param pollingStationPath path to file with polling station
 * @param electionDataPath path to file with presidential election results
 */
  public setData(pollingStationPath: string, electionDataPath: string) {
    this.pollingStationPath = pollingStationPath;
    this.electionDataPath = electionDataPath;
  }

  /** onMapReady event */
  public onMapReady(map: L.Map) {
    this.map = map;
  }

  /** Leflet draw method override */
  public draw() {
    d3.json(this.electionDataPath, (err, electionData) => {
      let index = 0;

      d3.json(this.pollingStationPath, (err2, fc) => {
        const featureCollection = fc as any;

        L.geoJSON(featureCollection, {
          style: (feature) => {
            if (index < MAX_POLLING) {
              return { color: this.electionCandidateColors[electionData[index].candidate.name] };
            }
          },
          onEachFeature: (feature, layer) => {
            const p = feature.properties as any;
            if (index < MAX_POLLING) {
              layer.bindPopup(
                "<h4>" + electionData[index].candidate.name + "</h4>" +
                "<hr>" +
                "<b>lieu</b>: " + electionData[index].bureau.name +
                "<br>" +
                "<b>pourcentages</b>: " + electionData[index].candidate.percentage + "%" +
                "<br>" +
                "<b>votes</b>: " + electionData[index].candidate.votes
              );
              index++;
            }
          },
        }).addTo(this.map);
      });
    });
  }
}
