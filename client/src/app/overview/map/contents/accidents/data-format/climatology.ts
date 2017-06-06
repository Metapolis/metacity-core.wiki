import { Luminosity } from "./enum/luminosity";
import { AtmosphericCondition } from "./enum/atmospheric-condition";

/**
 * Data transfer object with all details about a climatology
 */
export class Climatology {

    /**
     * Climatology luminosity (ref: Luminosity)
     */
    public luminosity: string;

    /**
     * Climatology atmospheric condition (ref: AtmosphericCondition)
     */
    public atmosphericCondition: string;
}
