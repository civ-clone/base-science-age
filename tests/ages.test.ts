import { ageOf, knownAdvances, playerAge } from '../lib/ageOf';
import Advance from '@civ-clone/core-science/Advance';
import AdvanceRegistry from '@civ-clone/core-science/AdvanceRegistry';
import Age from '../Age';
import AgeOf from '../Rules/AgeOf';
import AgeReached from '../Rules/AgeReached';
import Complete from '@civ-clone/core-science/Rules/Complete';
import Effect from '@civ-clone/core-rule/Effect';
import Engine from '@civ-clone/core-engine/Engine';
import Player from '@civ-clone/core-player/Player';
import PlayerResearch from '@civ-clone/core-science/PlayerResearch';
import RuleRegistry from '@civ-clone/core-rule/RuleRegistry';
import emitAgeReached from '../lib/events';
import { expect } from 'chai';
import latestAge from '../lib/latestAge';
import reachAge from '../lib/reached';

// Three ages. Fire and Stone are of the first, Wheel of the second, Cart of the third; Beyond can be repeated and is
//  of none.
class Old extends Age {}
class Middle extends Age {}
class New extends Age {}

class Fire extends Advance {}
class Stone extends Advance {}
class Wheel extends Advance {}
class Cart extends Advance {}
class Beyond extends Advance {
  static readonly repeatable = true;
}

const ages = [Old, Middle, New],
  of = new Map<typeof Advance, typeof Age>([
    [Fire, Old],
    [Stone, Old],
    [Wheel, Middle],
    [Cart, New],
  ]),
  ageFor = (AdvanceType: typeof Advance) => of.get(AdvanceType);

const setUp = (ready?: (playerResearch: PlayerResearch) => boolean) => {
  const ruleRegistry = new RuleRegistry(),
    advanceRegistry = new AdvanceRegistry(),
    playerResearch = new PlayerResearch(
      new Player(ruleRegistry),
      advanceRegistry,
      ruleRegistry
    ),
    reached: [typeof Age, typeof Age][] = [];

  advanceRegistry.register(Fire, Stone, Wheel, Cart, Beyond);
  ruleRegistry.register(
    new AgeOf(new Effect(latestAge(ages, ageFor))),
    new Complete(new Effect(reachAge(ruleRegistry, ready))),
    new AgeReached(
      new Effect(
        (research: PlayerResearch, age: typeof Age, previous: typeof Age) => {
          if (research === playerResearch) {
            reached.push([age, previous]);
          }
        }
      )
    )
  );

  return { ruleRegistry, playerResearch, reached };
};

describe('latestAge', (): void => {
  const age = latestAge(ages, ageFor);

  it('should be the first age when nothing is known', (): void => {
    expect(age([])).to.equal(Old);
  });

  it('should be the latest age any known advance belongs to, in any order', (): void => {
    expect(age([Fire, Wheel, Stone])).to.equal(Middle);
    expect(age([Cart, Fire])).to.equal(New);
  });

  it('should count an advance with no age for nothing', (): void => {
    expect(age([Beyond])).to.equal(Old);
  });

  it('should refuse no ages at all', (): void => {
    expect(() => latestAge([], ageFor)).to.throw(RangeError);
  });
});

describe('ageOf', (): void => {
  it('should be null when no rule answers', (): void => {
    expect(ageOf([Fire], new RuleRegistry())).to.equal(null);
  });

  it("should be the player's, from what they know", (): void => {
    const { ruleRegistry, playerResearch } = setUp();

    expect(playerAge(playerResearch, ruleRegistry)).to.equal(Old);

    playerResearch.addAdvance(Wheel);

    expect(knownAdvances(playerResearch)).to.eql([Wheel]);
    expect(playerAge(playerResearch, ruleRegistry)).to.equal(Middle);
  });

  it('should be null when the rule is switched off', (): void => {
    const { ruleRegistry, playerResearch } = setUp();

    ruleRegistry.get(AgeOf).forEach((rule) => rule.disable());

    expect(playerAge(playerResearch, ruleRegistry)).to.equal(null);
  });
});

describe('reachAge', (): void => {
  it('should reach each new age once, and not the first', (): void => {
    const { playerResearch, reached } = setUp();

    [Fire, Stone, Wheel, Fire, Beyond, Cart, Beyond].forEach((AdvanceType) =>
      playerResearch.addAdvance(AdvanceType)
    );

    expect(reached).to.eql([
      [Middle, Old],
      [New, Middle],
    ]);
  });

  it('should reach the later age once when an advance jumps one', (): void => {
    const { playerResearch, reached } = setUp();

    playerResearch.addAdvance(Fire);
    playerResearch.addAdvance(Cart);

    expect(reached).to.eql([[New, Old]]);
  });

  it('should reach nothing while not ready, and not catch up afterwards', (): void => {
    let ready = false;

    const { playerResearch, reached } = setUp(() => ready);

    playerResearch.addAdvance(Wheel);

    ready = true;

    playerResearch.addAdvance(Stone);

    expect(reached).to.eql([]);

    playerResearch.addAdvance(Cart);

    expect(reached).to.eql([[New, Middle]]);
  });

  it('should reach nothing with ages switched off', (): void => {
    const { ruleRegistry, playerResearch, reached } = setUp();

    ruleRegistry.get(AgeOf).forEach((rule) => rule.disable());
    playerResearch.addAdvance(Cart);

    expect(reached).to.eql([]);
  });
});

describe('emitAgeReached', (): void => {
  it("should tell the engine's listeners", (): void => {
    const engine = new Engine(),
      { playerResearch } = setUp(),
      heard: unknown[][] = [];

    engine.on('player:age-reached', (...args: unknown[]) => heard.push(args));
    emitAgeReached(engine)(playerResearch, Middle, Old);

    expect(heard).to.eql([[playerResearch, Middle, Old]]);
  });
});
