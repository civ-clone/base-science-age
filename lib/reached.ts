import {
  RuleRegistry,
  instance as ruleRegistryInstance,
} from '@civ-clone/core-rule/RuleRegistry';
import { ageOf, knownAdvances } from './ageOf';
import Advance from '@civ-clone/core-science/Advance';
import AgeReached from '../Rules/AgeReached';
import PlayerResearch from '@civ-clone/core-science/PlayerResearch';

/**
 * A research `Complete` effect: when the advance just gained takes its player into a new age, processes `AgeReached`
 * with the age and the one before it. Every way of gaining an advance (research, a hut, a Diplomat, a treaty) runs
 * `Complete`, so this hears them all. An advance that jumps a player over an age reaches the later one, once.
 *
 * `ready` says whether to look at all: a ruleset passes one that is false while a game is being set up, so the
 * advances a civilization starts with don't announce an age. A game that is loaded runs no `Complete`, so nothing is
 * announced then either.
 */
export const reachAge =
  (
    ruleRegistry: RuleRegistry = ruleRegistryInstance,
    ready: (playerResearch: PlayerResearch) => boolean = () => true
  ): ((playerResearch: PlayerResearch, advance: Advance) => void) =>
  (playerResearch: PlayerResearch, advance: Advance): void => {
    if (!ready(playerResearch)) {
      return;
    }

    const known = knownAdvances(playerResearch),
      index = playerResearch.complete().lastIndexOf(advance),
      before = known.filter((AdvanceType, at: number) => at !== index),
      previous = ageOf(before, ruleRegistry),
      age = ageOf(known, ruleRegistry);

    if (age === null || previous === null || age === previous) {
      return;
    }

    ruleRegistry.process(AgeReached, playerResearch, age, previous);
  };

export default reachAge;
