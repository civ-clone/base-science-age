"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.joining = void 0;
/**
 * Keeps quiet about the ages of players who are joining the game: those added while it is set up, and any added part-way
 * through a turn (a civilization that comes back with the advances it inherits, say), until the next turn starts. The
 * advances a civilization starts with are given as it is added, so they reach no age. Nothing is saved: a loaded game's
 * players are settled in.
 */
const joining = () => {
    const players = new Set();
    return {
        joined: (player) => {
            players.add(player);
        },
        settled: () => players.clear(),
        ready: (playerResearch) => !players.has(playerResearch.player()),
    };
};
exports.joining = joining;
exports.default = exports.joining;
//# sourceMappingURL=joining.js.map