# @civ-clone/base-science-age

Ages a civilization moves through as it learns, for any ruleset (civ-clone/web-renderer#1076).

A player's age is worked out from the advances they know, so nothing is saved for it: a game loads in the age it was
saved in.

- `Age`: a ruleset declares its ages as subclasses, as it does its advances.
- `Rules/AgeOf`: which age known advances put a player in. The first rule that applies decides; with none (or each
  switched off) there are no ages, and `ageOf` is `null`.
- `Rules/AgeReached`: a player has entered an age, from the one before it, by gaining an advance.
- `lib/ageOf`: `ageOf(known)`, `playerAge(playerResearch)` and `knownAdvances(playerResearch)`.
- `lib/latestAge`: an `AgeOf` effect where each advance belongs to one age. The age is the latest any known advance
  belongs to, or the first when none does.
- `lib/reached`: a research `Complete` effect that processes `AgeReached` when the advance just gained starts a new
  age. Every way of gaining an advance runs `Complete`. Its `ready` check keeps a game's setup (the advances a
  civilization starts with) quiet.
- `lib/joining`: a `ready` for that, with the player `Added` and turn `Start` effects it needs. A player added while the
  game is set up, or part-way through a turn (one that comes back with advances it inherits), announces no age until
  the next turn starts.
- `lib/events`: an `AgeReached` effect that emits `player:age-reached` with the player's research, the age and the one
  before.

`Low` so that the ruleset's own `Complete` rule, which tells of the advance, runs first:

```ts
const held = joining();

game.rules.register(
  new AgeOf(new Effect(latestAge(myAges, (Advance) => myAgeOf.get(Advance)))),
  new Added(new Effect(held.joined)),
  new Start(new Effect(held.settled)),
  new Complete(new Low(), new Effect(reachAge(game.rules, held.ready))),
  new AgeReached(new Effect(emitAgeReached(game.engine)))
);
```
