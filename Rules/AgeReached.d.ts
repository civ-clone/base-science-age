import Age from '../Age';
import PlayerResearch from '@civ-clone/core-science/PlayerResearch';
import Rule from '@civ-clone/core-rule/Rule';
/** A player has entered `age`, from `previous`, by gaining an advance. */
export declare class AgeReached extends Rule<
  [playerResearch: PlayerResearch, age: typeof Age, previous: typeof Age],
  void
> {}
export default AgeReached;
