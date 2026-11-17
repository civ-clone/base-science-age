import { RuleRegistry } from '@civ-clone/core-rule/RuleRegistry';
import Advance from '@civ-clone/core-science/Advance';
import Age from '../Age';
import PlayerResearch from '@civ-clone/core-science/PlayerResearch';
/** The age a civilization that knows `known` is in, or `null` when no `AgeOf` rule answers (ages aren't in play). */
export declare const ageOf: (
  known: (typeof Advance)[],
  ruleRegistry?: RuleRegistry
) => typeof Age | null;
/** The advances a player knows, as their types. */
export declare const knownAdvances: (
  playerResearch: PlayerResearch
) => (typeof Advance)[];
/**
 * The age a player is in: worked out from what they know, so nothing is saved for it and a game loads in the age it
 * was saved in.
 */
export declare const playerAge: (
  playerResearch: PlayerResearch,
  ruleRegistry?: RuleRegistry
) => typeof Age | null;
export default ageOf;
