import Age from '../Age';
import Engine from '@civ-clone/core-engine/Engine';
import PlayerResearch from '@civ-clone/core-science/PlayerResearch';
/** An `AgeReached` effect: tells the engine's listeners (`player:age-reached`). */
export declare const emitAgeReached: (
  engine: Engine
) => (
  playerResearch: PlayerResearch,
  age: typeof Age,
  previous: typeof Age
) => void;
export default emitAgeReached;
