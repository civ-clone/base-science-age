import DataObject from '@civ-clone/core-data-object/DataObject';
/**
 * An age a civilization moves through as it learns. A ruleset declares its ages as subclasses, as it does its advances,
 * and says which age known advances put a player in with an `AgeOf` rule.
 */
export declare class Age extends DataObject {}
export default Age;
