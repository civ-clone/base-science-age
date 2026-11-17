"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.latestAge = void 0;
/**
 * An `AgeOf` effect for a ruleset where each advance belongs to one age: the latest of `ages` (in order) that any known
 * advance belongs to, by `ageFor`, or the first when none does, so a civilization that knows nothing is in the first
 * age. An advance `ageFor` doesn't place (one that can be repeated, say) counts for nothing.
 */
const latestAge = (ages, ageFor) => {
    if (ages.length === 0) {
        throw new RangeError('There must be at least one age.');
    }
    return (known) => known.reduce((latest, AdvanceType) => {
        const age = ageFor(AdvanceType);
        return age !== undefined && ages.indexOf(age) > ages.indexOf(latest)
            ? age
            : latest;
    }, ages[0]);
};
exports.latestAge = latestAge;
exports.default = exports.latestAge;
//# sourceMappingURL=latestAge.js.map