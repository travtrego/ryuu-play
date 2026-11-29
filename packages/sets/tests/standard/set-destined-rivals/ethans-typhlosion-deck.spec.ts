import {
  AttackAction,
  CardType,
  ChooseCardsPrompt,
  ChooseEnergyPrompt,
  ChoosePokemonPrompt,
  PlayCardAction,
  ResolvePromptAction,
  SelectPrompt,
  ShowCardsPrompt,
  Simulator,
  Stage,
  UseAbilityAction,
  Weakness,
} from '@ptcg/common';

import { EthansAdventure } from '../../../src/standard/set-destined-rivals/ethans-adventure';
import { EthansCyndaquil } from '../../../src/standard/set-destined-rivals/ethans-cyndaquil';
import { EthansQuilava } from '../../../src/standard/set-destined-rivals/ethans-quilava';
import { EthansTyphlosion } from '../../../src/standard/set-destined-rivals/ethans-typhlosion';
import { Blowtorch } from '../../../src/standard/set-phantasmal-flames/blowtorch';
import { RedeemableTicket } from '../../../src/standard/set-journey-together/redeemable-ticket';
import { VictiniSSP } from '../../../src/standard/set-surging-sparks/victini';
import { GravityMountain } from '../../../src/standard/set-surging-sparks/gravity-mountain';
import { BraveBangle } from '../../../src/standard/set-white-flare/brave-bangle';
import { IgnitionEnergy } from '../../../src/standard/set-white-flare/ignition-energy';
import { TestCard } from '../../test-cards/test-card';
import { TestEnergy } from '../../test-cards/test-energy';
import { TestPokemon } from '../../test-cards/test-pokemon';
import { TestPokemonBlockPowers } from '../../test-cards/test-pokemon-block-powers';
import { TestUtils } from '../../test-utils';

class Defender extends TestPokemon {
  public weakness: Weakness[] = [];
  constructor(weakness?: CardType) {
    super();
    if (weakness !== undefined) {
      this.weakness = [{ type: weakness }];
    }
  }
}

describe('Ethan\'s Typhlosion deck cards', () => {
  let sim: Simulator;

  beforeEach(() => {
    sim = TestUtils.createTestSimulator();
    sim.store.state.turn = 5;
  });

  describe('printed stats', () => {
    it('Cyndaquil, Quilava and Typhlosion', () => {
      const cyndaquil = new EthansCyndaquil();
      expect([cyndaquil.stage, cyndaquil.hp, cyndaquil.cardTypes]).toEqual([Stage.BASIC, 70, [CardType.FIRE]]);
      expect(cyndaquil.weakness).toEqual([{ type: CardType.WATER }]);
      expect(cyndaquil.retreat).toEqual([CardType.COLORLESS]);

      const quilava = new EthansQuilava();
      expect([quilava.stage, quilava.hp, quilava.evolvesFrom]).toEqual([Stage.STAGE_1, 100, 'Ethan\'s Cyndaquil']);
      expect(quilava.weakness).toEqual([{ type: CardType.WATER }]);
      expect(quilava.retreat).toEqual([CardType.COLORLESS]);

      const typhlosion = new EthansTyphlosion();
      expect([typhlosion.stage, typhlosion.hp, typhlosion.evolvesFrom])
        .toEqual([Stage.STAGE_2, 170, 'Ethan\'s Quilava']);
      expect(typhlosion.weakness).toEqual([{ type: CardType.WATER }]);
      expect(typhlosion.retreat).toEqual([CardType.COLORLESS, CardType.COLORLESS]);
      expect(typhlosion.attacks.map(a => a.cost))
        .toEqual([[CardType.FIRE], [CardType.FIRE, CardType.FIRE, CardType.COLORLESS]]);
    });

    it('Victini', () => {
      const victini = new VictiniSSP();
      expect([victini.stage, victini.hp, victini.cardTypes]).toEqual([Stage.BASIC, 70, [CardType.FIRE]]);
      expect(victini.weakness).toEqual([{ type: CardType.WATER }]);
      expect(victini.retreat).toEqual([CardType.COLORLESS]);
      expect(victini.attacks[0].cost).toEqual([CardType.FIRE, CardType.COLORLESS]);
    });
  });

  describe('attacks', () => {
    it('Ember does 30 and discards an Energy from Cyndaquil', () => {
      const { player, opponent } = TestUtils.getAll(sim);
      TestUtils.setActive(sim, [new EthansCyndaquil()], [CardType.FIRE, CardType.FIRE]);
      sim.dispatch(new AttackAction(1, 'Ember'));
      const prompt = TestUtils.lastPrompt(sim, player) as ChooseEnergyPrompt;
      expect(prompt instanceof ChooseEnergyPrompt).toBeTrue();
      sim.dispatch(new ResolvePromptAction(prompt.id, [prompt.energy[0]]));
      expect(opponent.active.damage).toEqual(30);
      expect(player.active.energies.cards.length).toEqual(1);
      expect(player.discard.cards.length).toEqual(1);
    });

    it('Combustion does 40; Steam Artillery does 160', () => {
      const { opponent } = TestUtils.getAll(sim);
      TestUtils.setActive(sim, [new EthansCyndaquil(), new EthansQuilava()], [CardType.FIRE]);
      sim.dispatch(new AttackAction(1, 'Combustion'));
      expect(opponent.active.damage).toEqual(40);

      const sim2 = TestUtils.createTestSimulator();
      sim2.store.state.turn = 5;
      TestUtils.setActive(sim2, [new EthansTyphlosion()], [CardType.FIRE, CardType.FIRE, CardType.FIRE]);
      sim2.dispatch(new AttackAction(1, 'Steam Artillery'));
      expect(TestUtils.getAll(sim2).opponent.active.damage).toEqual(160);
    });

    it('Buddy Blast does 40 plus 60 for each Ethan\'s Adventure in the discard pile', () => {
      const { player, opponent } = TestUtils.getAll(sim);
      player.discard.cards = [new EthansAdventure(), new EthansAdventure(), new TestCard(), new EthansAdventure()];
      player.hand.cards = [new EthansAdventure()];
      TestUtils.setActive(sim, [new EthansTyphlosion()], [CardType.FIRE]);
      sim.dispatch(new AttackAction(1, 'Buddy Blast'));
      expect(opponent.active.damage).toEqual(40 + 180);
    });

    it('Buddy Blast with no Ethan\'s Adventure in the discard pile does 40', () => {
      const { opponent } = TestUtils.getAll(sim);
      TestUtils.setActive(sim, [new EthansTyphlosion()], [CardType.FIRE]);
      sim.dispatch(new AttackAction(1, 'Buddy Blast'));
      expect(opponent.active.damage).toEqual(40);
    });
  });

  describe('Victory Cheer (Victini)', () => {
    it('adds 10 per Victini to Evolution Fire Pokémon attacks on the Active, before Weakness', () => {
      const { player, opponent } = TestUtils.getAll(sim);
      opponent.active.pokemons.cards = [new Defender(CardType.FIRE)];
      player.bench[0] = TestUtils.pokemonSlot([new VictiniSSP()]);
      player.bench[1] = TestUtils.pokemonSlot([new VictiniSSP()]);
      TestUtils.setActive(sim, [new EthansCyndaquil(), new EthansQuilava()], [CardType.FIRE]);
      sim.dispatch(new AttackAction(1, 'Combustion'));
      expect(opponent.active.damage).toEqual((40 + 20) * 2);
    });

    it('does not help Basic Pokémon (Victini\'s own Flare included)', () => {
      const { player, opponent } = TestUtils.getAll(sim);
      player.bench[0] = TestUtils.pokemonSlot([new VictiniSSP()]);
      TestUtils.setActive(sim, [new VictiniSSP()], [CardType.FIRE, CardType.FIRE]);
      sim.dispatch(new AttackAction(1, 'Flare'));
      expect(opponent.active.damage).toEqual(30);
    });

    it('does not help non-Fire Evolution Pokémon, and is off under an Ability lock', () => {
      const { player, opponent } = TestUtils.getAll(sim);
      const evolved = new TestPokemon();
      evolved.stage = Stage.STAGE_1;
      evolved.cardTypes = [CardType.WATER];
      player.bench[0] = TestUtils.pokemonSlot([new VictiniSSP()]);
      TestUtils.setActive(sim, [evolved], [CardType.COLORLESS]);
      sim.dispatch(new AttackAction(1, 'Test attack'));
      expect(opponent.active.damage).toEqual(10);

      const sim2 = TestUtils.createTestSimulator();
      sim2.store.state.turn = 5;
      const all = TestUtils.getAll(sim2);
      all.opponent.active.pokemons.cards = [new TestPokemonBlockPowers()];
      all.player.bench[0] = TestUtils.pokemonSlot([new VictiniSSP()]);
      TestUtils.setActive(sim2, [new EthansCyndaquil(), new EthansQuilava()], [CardType.FIRE]);
      sim2.dispatch(new AttackAction(1, 'Combustion'));
      expect(all.opponent.active.damage).toEqual(40);
    });
  });

  describe('Bonded by the Journey (Quilava)', () => {
    it('searches the deck for an Ethan\'s Adventure, once per turn', () => {
      const { player, opponent } = TestUtils.getAll(sim);
      const adventure = new EthansAdventure();
      player.deck.cards = [new TestPokemon(), new TestCard(), adventure];
      TestUtils.setActive(sim, [new EthansCyndaquil(), new EthansQuilava()]);
      sim.dispatch(new UseAbilityAction(1, 'Bonded by the Journey', TestUtils.target(sim, player.active)));
      const prompt = TestUtils.lastPrompt(sim, player) as ChooseCardsPrompt;
      expect(prompt instanceof ChooseCardsPrompt).toBeTrue();
      expect(prompt.options.blocked).toEqual([0, 1]);
      sim.dispatch(new ResolvePromptAction(prompt.id, [adventure]));
      const show = TestUtils.lastPrompt(sim, opponent) as ShowCardsPrompt;
      expect(show instanceof ShowCardsPrompt).toBeTrue();
      sim.dispatch(new ResolvePromptAction(show.id, true));
      expect(player.hand.cards).toEqual([adventure]);
      expect(player.deck.cards.length).toEqual(2);

      expect(() => sim.dispatch(new UseAbilityAction(1, 'Bonded by the Journey',
        TestUtils.target(sim, player.active)))).toThrow();
    });
  });

  describe('Ethan\'s Adventure', () => {
    it('finds up to 3 Ethan\'s Pokémon and Basic Fire Energy', () => {
      const { player, opponent } = TestUtils.getAll(sim);
      const cyndaquil = new EthansCyndaquil();
      const typhlosion = new EthansTyphlosion();
      const fire = new TestEnergy(CardType.FIRE);
      const water = new TestEnergy(CardType.WATER);
      const special = new IgnitionEnergy();
      player.deck.cards = [cyndaquil, new TestPokemon(), water, typhlosion, fire, special, new EthansAdventure()];
      player.hand.cards = [new EthansAdventure()];
      sim.dispatch(new PlayCardAction(1, 0, TestUtils.target(sim)));
      const prompt = TestUtils.lastPrompt(sim, player) as ChooseCardsPrompt;
      expect(prompt instanceof ChooseCardsPrompt).toBeTrue();
      expect(prompt.options.max).toEqual(3);
      expect(prompt.options.blocked).toEqual([1, 2, 5, 6]);
      sim.dispatch(new ResolvePromptAction(prompt.id, [cyndaquil, typhlosion, fire]));
      const show = TestUtils.lastPrompt(sim, opponent) as ShowCardsPrompt;
      sim.dispatch(new ResolvePromptAction(show.id, true));
      expect(player.hand.cards).toEqual([cyndaquil, typhlosion, fire]);
      expect(player.supporter.cards.length).toEqual(1);
      expect(player.deck.cards.length).toEqual(4);
    });
  });

  describe('Redeemable Ticket', () => {
    it('puts the Prize cards under the deck and takes as many new Prizes from the top', () => {
      const { player } = TestUtils.getAll(sim);
      const oldPrizes = player.prizes.slice(0, 4).map(p => p.cards[0]);
      const slots = player.prizes.slice();
      player.prizes[4].cards = [];
      player.prizes[5].cards = [];
      const top = TestUtils.makeTestCards(4);
      const rest = TestUtils.makeTestCards(10);
      player.deck.cards = [...top, ...rest];
      player.hand.cards = [new RedeemableTicket()];
      sim.dispatch(new PlayCardAction(1, 0, TestUtils.target(sim)));
      expect(player.getPrizeLeft()).toEqual(4);
      expect(player.prizes.slice(0, 4).map(p => p.cards[0])).toEqual(top);
      expect(player.prizes[4].cards.length).toEqual(0);
      // The same (face-down) Prize slots are refilled.
      expect(player.prizes).toEqual(slots);
      expect(player.prizes.every((p, i) => p === slots[i])).toBeTrue();
      expect(player.deck.cards.length).toEqual(14);
      expect(player.deck.cards.slice(10)).toEqual(jasmine.arrayWithExactContents(oldPrizes));
      expect(player.discard.cards.length).toEqual(1);
    });
  });

  describe('Blowtorch', () => {
    it('needs a Basic Fire Energy in hand to discard', () => {
      const { player } = TestUtils.getAll(sim);
      player.stadium.cards = [new GravityMountain()];
      player.hand.cards = [new Blowtorch(), new TestEnergy(CardType.WATER)];
      expect(() => sim.dispatch(new PlayCardAction(1, 0, TestUtils.target(sim)))).toThrow();
    });

    it('needs something to discard', () => {
      const { player } = TestUtils.getAll(sim);
      player.hand.cards = [new Blowtorch(), new TestEnergy(CardType.FIRE)];
      expect(() => sim.dispatch(new PlayCardAction(1, 0, TestUtils.target(sim)))).toThrow();
    });

    it('discards a Stadium in play when that is the only target', () => {
      const { player, opponent } = TestUtils.getAll(sim);
      const stadium = new GravityMountain();
      opponent.stadium.cards = [stadium];
      const fire = new TestEnergy(CardType.FIRE);
      player.hand.cards = [new Blowtorch(), fire];
      sim.dispatch(new PlayCardAction(1, 0, TestUtils.target(sim)));
      const prompt = TestUtils.lastPrompt(sim, player) as ChooseCardsPrompt;
      sim.dispatch(new ResolvePromptAction(prompt.id, [fire]));
      expect(opponent.stadium.cards.length).toEqual(0);
      expect(opponent.discard.cards).toEqual([stadium]);
      expect(player.hand.cards.length).toEqual(0);
      expect(player.discard.cards.length).toEqual(2);
    });

    it('discards a Tool or Special Energy from an opponent\'s Pokémon, choosing between them', () => {
      const { player, opponent } = TestUtils.getAll(sim);
      player.stadium.cards = [new GravityMountain()];
      const bangle = new BraveBangle();
      const ignition = new IgnitionEnergy();
      opponent.bench[0] = TestUtils.pokemonSlot([new TestPokemon()], [CardType.FIRE], [bangle]);
      opponent.bench[0].energies.cards.push(ignition);
      const fire = new TestEnergy(CardType.FIRE);
      player.hand.cards = [new Blowtorch(), fire];
      sim.dispatch(new PlayCardAction(1, 0, TestUtils.target(sim)));
      let prompt = TestUtils.lastPrompt(sim, player);
      sim.dispatch(new ResolvePromptAction(prompt!.id, [fire]));
      prompt = TestUtils.lastPrompt(sim, player);
      expect(prompt instanceof SelectPrompt).toBeTrue();
      sim.dispatch(new ResolvePromptAction(prompt!.id, 0));
      prompt = TestUtils.lastPrompt(sim, player);
      expect(prompt instanceof ChoosePokemonPrompt).toBeTrue();
      sim.dispatch(new ResolvePromptAction(prompt!.id, [opponent.bench[0]]));
      prompt = TestUtils.lastPrompt(sim, player) as ChooseCardsPrompt;
      expect(prompt instanceof ChooseCardsPrompt).toBeTrue();
      expect((prompt as ChooseCardsPrompt).cards.cards).toEqual([bangle, ignition]);
      sim.dispatch(new ResolvePromptAction(prompt!.id, [ignition]));
      expect(opponent.discard.cards).toEqual([ignition]);
      expect(opponent.bench[0].getTools()).toEqual([bangle]);
      expect(opponent.bench[0].energies.cards.length).toEqual(1);
      expect(player.stadium.cards.length).toEqual(1);
      expect(player.discard.cards.length).toEqual(2);
    });

    it('cancelling the energy choice keeps Blowtorch in hand', () => {
      const { player, opponent } = TestUtils.getAll(sim);
      opponent.stadium.cards = [new GravityMountain()];
      player.hand.cards = [new Blowtorch(), new TestEnergy(CardType.FIRE)];
      sim.dispatch(new PlayCardAction(1, 0, TestUtils.target(sim)));
      const prompt = TestUtils.lastPrompt(sim, player)!;
      sim.dispatch(new ResolvePromptAction(prompt.id, null));
      expect(player.hand.cards.length).toEqual(2);
      expect(opponent.stadium.cards.length).toEqual(1);
    });
  });
});
