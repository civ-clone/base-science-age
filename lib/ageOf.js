"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.playerAge = exports.knownAdvances = exports.ageOf = void 0;
const RuleRegistry_1 = require("@civ-clone/core-rule/RuleRegistry");
const AgeOf_1 = require("../Rules/AgeOf");
/** The age a civilization that knows `known` is in, or `null` when no `AgeOf` rule answers (ages aren't in play). */
const ageOf = (known, ruleRegistry = RuleRegistry_1.instance) => {
    const [age] = ruleRegistry.process(AgeOf_1.default, known);
    return age !== null && age !== void 0 ? age : null;
};
exports.ageOf = ageOf;
/** The advances a player knows, as their types. */
const knownAdvances = (playerResearch) => playerResearch
    .complete()
    .map((advance) => advance.sourceClass());
exports.knownAdvances = knownAdvances;
/**
 * The age a player is in: worked out from what they know, so nothing is saved for it and a game loads in the age it
 * was saved in.
 */
const playerAge = (playerResearch, ruleRegistry = RuleRegistry_1.instance) => (0, exports.ageOf)((0, exports.knownAdvances)(playerResearch), ruleRegistry);
exports.playerAge = playerAge;
exports.default = exports.ageOf;
//# sourceMappingURL=ageOf.js.map