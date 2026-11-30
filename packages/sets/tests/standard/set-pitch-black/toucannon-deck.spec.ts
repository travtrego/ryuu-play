import {
  AttackAction,
  CardType,
  ChooseCardsPrompt,
  PlayCardAction,
  ResolvePromptAction,
  Simulator,
  Stage,
  UseAbilityAction,
} from '@ptcg/common';

import { Pikipek } from '../../../src/standard/set-pitch-black/pikipek';
import { Trumbeak } from '../../../src/standard/set-pitch-black/trumbeak';
import { Toucannon } from '../../../src/standard/set-pitch-black/toucannon';
import { Hassel } from '../../../src/standard/set-twilight-masquerade/hassel';
import { SpikyEnergy } from '../../../src/standard/set-journey-together/spiky-energy';
import { TestPokemon } from '../../test-cards/test-pokemon';
import { TestUtils } from '../../test-utils';

describe('Toucannon deck cards', () => {
  let sim: Simulator;

  beforeEach(() => {
    sim = TestUtils.createTestSimulator();
    sim.store.state.turn = 5;
  });

  describe('printed stats', () => {
    it('Pikipek, Trumbeak and Toucannon', () => {
      const pikipek = new Pikipek();
      expect([pikipek.stage, pikipek.hp, pikipek.cardTypes]).toEqual([Stage.BASIC, 70, [CardType.COLORLESS]]);
      expect(pikipek.weakness).toEqual([{ type: CardType.LIGHTNING }]);
      expect(pikipek.resistance).toEqual([{ type: CardType.FIGHTING, value: -30 }]);
      expect(pikipek.retreat).toEqual([CardType.COLORLESS]);
      expect(pikipek.attacks[0].cost).toEqual([CardType.COLORLESS]);

      const trumbeak = new Trumbeak();
      expect([trumbeak.stage, trumbeak.hp, trumbeak.evolvesFrom]).toEqual([Stage.STAGE_1, 90, 'Pikipek']);
      expect(trumbeak.weakness).toEqual([{ type: CardType.LIGHTNING }]);
      expect(trumbeak.resistance).toEqual([{ type: CardType.FIGHTING, value: -30 }]);
      expect(trumbeak.retreat).toEqual([CardType.COLORLESS]);
      expect(trumbeak.attacks[0].cost).toEqual([CardType.COLORLESS]);

      const toucannon = new Toucannon();
      expect([toucannon.stage, toucannon.hp, toucannon.evolvesFrom]).toEqual([Stage.STAGE_2, 150, 'Trumbeak']);
      expect(toucannon.weakness).toEqual([{ type: CardType.LIGHTNING }]);
      expect(toucannon.resistance).toEqual([{ type: CardType.FIGHTING, value: -30 }]);
      expect(toucannon.retreat).toEqual([CardType.COLORLESS, CardType.COLORLESS]);
      expect(toucannon.attacks[0].cost).toEqual([CardType.COLORLESS]);
    });
  });

  describe('Pikipek', () => {
    it('Double Stab does 10 for each heads', () => {
      const { opponent } = TestUtils.getAll(sim);
      TestUtils.setActive(sim, [new Pikipek()], [CardType.COLORLESS]);
      TestUtils.setFlipResults(sim, [true, false]);
      sim.dispatch(new AttackAction(1, 'Double Stab'));
      expect(opponent.active.damage).toEqual(10);
    });

    it('Double Stab does 20 on two heads and 0 on two tails', () => {
      TestUtils.setActive(sim, [new Pikipek()], [CardType.COLORLESS]);
      TestUtils.setFlipResults(sim, [true, true]);
      sim.dispatch(new AttackAction(1, 'Double Stab'));
      expect(TestUtils.getAll(sim).opponent.active.damage).toEqual(20);

      const sim2 = TestUtils.createTestSimulator();
      sim2.store.state.turn = 5;
      TestUtils.setActive(sim2, [new Pikipek()], [CardType.COLORLESS]);
      TestUtils.setFlipResults(sim2, [false, false]);
      sim2.dispatch(new AttackAction(1, 'Double Stab'));
      expect(TestUtils.getAll(sim2).opponent.active.damage).toEqual(0);
    });
  });

  describe('Trumbeak', () => {
    it('Fly on heads does 30 and prevents damage from the opponent\'s next attack', () => {
      const { player, opponent } = TestUtils.getAll(sim);
      TestUtils.setActive(sim, [new Pikipek(), new Trumbeak()], [CardType.COLORLESS]);
      TestUtils.setFlipResults(sim, [true]);
      sim.dispatch(new AttackAction(1, 'Fly'));
      expect(opponent.active.damage).toEqual(30);
      sim.dispatch(new AttackAction(2, 'Test attack'));
      expect(player.active.damage).toEqual(0);
    });

    it('Fly on tails does nothing and gives no protection', () => {
      const { player, opponent } = TestUtils.getAll(sim);
      TestUtils.setActive(sim, [new Pikipek(), new Trumbeak()], [CardType.COLORLESS]);
      TestUtils.setFlipResults(sim, [false]);
      sim.dispatch(new AttackAction(1, 'Fly'));
      expect(opponent.active.damage).toEqual(0);
      sim.dispatch(new AttackAction(2, 'Test attack'));
      expect(player.active.damage).toEqual(10);
    });
  });

  describe('Toucannon', () => {
    it('Feather Rondo does 60 plus 20 for each Benched Pokémon on both sides', () => {
      const { player, opponent } = TestUtils.getAll(sim);
      player.bench[0] = TestUtils.pokemonSlot([new TestPokemon()]);
      player.bench[1] = TestUtils.pokemonSlot([new TestPokemon()]);
      opponent.bench[3] = TestUtils.pokemonSlot([new TestPokemon()]);
      TestUtils.setActive(sim, [new Toucannon()], [CardType.COLORLESS]);
      sim.dispatch(new AttackAction(1, 'Feather Rondo'));
      expect(opponent.active.damage).toEqual(60 + 3 * 20);
    });

    it('Feather Rondo with empty Benches does 60', () => {
      const { opponent } = TestUtils.getAll(sim);
      TestUtils.setActive(sim, [new Toucannon()], [CardType.COLORLESS]);
      sim.dispatch(new AttackAction(1, 'Feather Rondo'));
      expect(opponent.active.damage).toEqual(60);
    });

    it('Aerial Draw draws 1 card, once a turn for each Toucannon', () => {
      const { player } = TestUtils.getAll(sim);
      TestUtils.setActive(sim, [new Toucannon()]);
      player.bench[0].pokemons.cards = [new Toucannon()];
      sim.dispatch(new UseAbilityAction(1, 'Aerial Draw', TestUtils.target(sim, player.active)));
      expect(player.hand.cards.length).toEqual(1);
      sim.dispatch(new UseAbilityAction(1, 'Aerial Draw', TestUtils.target(sim, player.bench[0])));
      expect(player.hand.cards.length).toEqual(2);
      expect(player.deck.cards.length).toEqual(48);
      expect(() => sim.dispatch(new UseAbilityAction(1, 'Aerial Draw', TestUtils.target(sim, player.active))))
        .toThrow();
    });

    it('Aerial Draw can\'t be used with an empty deck', () => {
      const { player } = TestUtils.getAll(sim);
      TestUtils.setActive(sim, [new Toucannon()]);
      player.deck.cards = [];
      expect(() => sim.dispatch(new UseAbilityAction(1, 'Aerial Draw', TestUtils.target(sim, player.active))))
        .toThrow();
    });
  });

  describe('Hassel', () => {
    it('can\'t be played unless one of your Pokémon was Knocked Out during the opponent\'s last turn', () => {
      const { player } = TestUtils.getAll(sim);
      player.hand.cards = [new Hassel()];
      expect(() => sim.dispatch(new PlayCardAction(1, 0, TestUtils.target(sim)))).toThrow();
      expect(player.hand.cards.length).toEqual(1);
    });

    it('looks at the top 8 cards and puts up to 3 into the hand', () => {
      const { player } = TestUtils.getAll(sim);
      player.knockedOutTurn = 4;
      const top = TestUtils.makeTestCards(8);
      const rest = TestUtils.makeTestCards(5);
      player.deck.cards = [...top, ...rest];
      player.hand.cards = [new Hassel()];
      sim.dispatch(new PlayCardAction(1, 0, TestUtils.target(sim)));
      const prompt = TestUtils.lastPrompt(sim, player) as ChooseCardsPrompt;
      expect(prompt instanceof ChooseCardsPrompt).toBeTrue();
      expect(prompt.cards.cards.length).toEqual(8);
      expect(prompt.options.max).toEqual(3);
      sim.dispatch(new ResolvePromptAction(prompt.id, [top[1], top[4], top[7]]));
      expect(player.hand.cards).toEqual([top[1], top[4], top[7]]);
      expect(player.deck.cards.length).toEqual(10);
      expect(player.supporter.cards.length).toEqual(1);
    });
  });

  describe('Spiky Energy', () => {
    it('provides C and puts 2 damage counters on the attacker when the Active is damaged', () => {
      const { player, opponent } = TestUtils.getAll(sim);
      const spiky = new SpikyEnergy();
      expect(spiky.provides).toEqual([CardType.COLORLESS]);
      opponent.active.energies.cards = [spiky];
      sim.dispatch(new AttackAction(1, 'Test attack'));
      expect(opponent.active.damage).toEqual(10);
      expect(player.active.damage).toEqual(20);
    });

    it('does nothing on a Benched Pokémon', () => {
      const { player, opponent } = TestUtils.getAll(sim);
      opponent.bench[0] = TestUtils.pokemonSlot([new TestPokemon()]);
      opponent.bench[0].energies.cards = [new SpikyEnergy()];
      sim.dispatch(new AttackAction(1, 'Test attack'));
      expect(player.active.damage).toEqual(0);
    });
  });
});
