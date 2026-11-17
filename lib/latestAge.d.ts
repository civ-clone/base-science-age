import Advance from '@civ-clone/core-science/Advance';
import Age from '../Age';
/**
 * An `AgeOf` effect for a ruleset where each advance belongs to one age: the latest of `ages` (in order) that any known
 * advance belongs to, by `ageFor`, or the first when none does, so a civilization that knows nothing is in the first
 * age. An advance `ageFor` doesn't place (one that can be repeated, say) counts for nothing.
 */
export declare const latestAge: (
  ages: readonly (typeof Age)[],
  ageFor: (AdvanceType: typeof Advance) => typeof Age | undefined
) => (known: (typeof Advance)[]) => typeof Age;
export default latestAge;
