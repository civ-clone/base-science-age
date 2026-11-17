import Advance from '@civ-clone/core-science/Advance';
import Age from '../Age';
import Rule from '@civ-clone/core-rule/Rule';
/**
 * The age a civilization that knows these advances is in. The first rule that applies decides, so one should always
 * answer.
 */
export declare class AgeOf extends Rule<
  [known: (typeof Advance)[]],
  typeof Age
> {}
export default AgeOf;
