"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.emitAgeReached = void 0;
/** An `AgeReached` effect: tells the engine's listeners (`player:age-reached`). */
const emitAgeReached = (engine) => (playerResearch, age, previous) => {
    engine.emit('player:age-reached', playerResearch, age, previous);
};
exports.emitAgeReached = emitAgeReached;
exports.default = exports.emitAgeReached;
//# sourceMappingURL=events.js.map