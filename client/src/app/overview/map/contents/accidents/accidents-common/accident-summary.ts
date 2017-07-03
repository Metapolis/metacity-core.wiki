import { Location } from "./location";
import { CollisionType } from "../../../../../common/enum/accident/collision-type";
import { Climatology } from "./climatology";

/**
 * Contains accident summary info
 */
export class AccidentSummary {

    /**
     * Accident's id
     */
    public id: number;

    /**
     * Accident's location
     */
    public location: Location;

    /**
     * Car accident's collision type (ref: CollisionType)
     */
    public collisionType: string;

    /**
     * Car accident's climatology
     */
    public climatology: Climatology;
}
