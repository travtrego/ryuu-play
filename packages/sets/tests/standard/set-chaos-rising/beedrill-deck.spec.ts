import {
  AttackAction,
  CardTag,
  CardType,
  PokemonCard,
  Simulator,
  Stage,
} from '@ptcg/common';

import { WeedleCRI } from '../../../src/standard/set-chaos-rising/weedle';
import { KakunaCRI } from '../../../src/standard/set-chaos-rising/kakuna';
import { BeedrillEx } from '../../../src/standard/set-chaos-rising/beedrill-ex';
import { FlutterMane } from '../../../src/standard/set-temporal-forces/flutter-mane';
import { TestPokemon } from '../../test-cards/test-pokemon';
import { TestUtils } from '../../test-utils';

/** A 400 HP Fire attacker (Weedle, Kakuna and Beedrill ex are weak to Fire). */
class FireAttacker extends TestPokemon {
  public cardTypes: CardType[] = [CardType.FIRE];
  public attacks = [{ name: 'Test attack', cost: [], damage: '30', text: '' }];
}

/** An older Beedrill (not an ex) for Rumbling Bees' count. */
class PlainBeedrill extends TestPokemon {
  public stage: Stage = Stage.STAGE_2;
  public name = 'Beedrill';
  public fullName = 'Beedrill TEST';
}

describe('Beedrill deck cards', () => {
  let sim: Simulator;

  beforeEach(() => {
    sim = TestUtils.createTestSimulator();
    sim.store.state.turn = 5;
  });

  describe('printed stats', () => {
    it('Weedle, Kakuna and Beedrill ex', () => {
      const weedle = new WeedleCRI();
      expect([weedle.stage, weedle.hp, weedle.cardTypes]).toEqual([Stage.BASIC, 50, [CardType.GRASS]]);
      expect(weedle.weakness).toEqual([{ type: CardType.FIRE }]);
      expect(weedle.resistance).toEqual([]);
      expect(weedle.retreat).toEqual([CardType.COLORLESS]);
      expect(weedle.attacks[0].cost).toEqual([CardType.GRASS]);
      expect(weedle.fullName).toEqual('Weedle CRI');

      const kakuna = new KakunaCRI();
      expect([kakuna.stage, kakuna.evolvesFrom, kakuna.hp]).toEqual([Stage.STAGE_1, 'Weedle', 80]);
      expect(kakuna.cardTypes).toEqual([CardType.GRASS]);
      expect(kakuna.weakness).toEqual([{ type: CardType.FIRE }]);
      expect(kakuna.resistance).toEqual([]);
      expect(kakuna.retreat.length).toEqual(3);
      expect(kakuna.attacks[0]).toEqual({ name: 'Hang Down', cost: [CardType.GRASS], damage: '20', text: '' });
      expect(kakuna.fullName).toEqual('Kakuna CRI');

      const beedrill = new BeedrillEx();
      expect([beedrill.stage, beedrill.evolvesFrom, beedrill.hp]).toEqual([Stage.STAGE_2, 'Kakuna', 310]);
      expect(beedrill.cardTypes).toEqual([CardType.GRASS]);
      expect(beedrill.tags).toEqual([CardTag.POKEMON_EX]);
      expect(beedrill.weakness).toEqual([{ type: CardType.FIRE }]);
      expect(beedrill.resistance).toEqual([]);
      expect(beedrill.retreat).toEqual([CardType.COLORLESS]);
      expect(beedrill.powers).toEqual([]);
      expect(beedrill.attacks.length).toEqual(1);
      expect(beedrill.attacks[0].cost).toEqual([CardType.GRASS]);
      expect(beedrill.fullName).toEqual('Beedrill ex CRI');
    });
  });

  describe('Weedle', () => {
    it('Surprise Attack does 30 on heads', () => {
      const { opponent } = TestUtils.getAll(sim);
      TestUtils.setActive(sim, [new WeedleCRI()], [CardType.GRASS]);
      TestUtils.setFlipResults(sim, [true]);
      sim.dispatch(new AttackAction(1, 'Surprise Attack'));
      expect(opponent.active.damage).toEqual(30);
    });

    it('Surprise Attack does nothing on tails', () => {
      const { opponent } = TestUtils.getAll(sim);
      TestUtils.setActive(sim, [new WeedleCRI()], [CardType.GRASS]);
      TestUtils.setFlipResults(sim, [false]);
      sim.dispatch(new AttackAction(1, 'Surprise Attack'));
      expect(opponent.active.damage).toEqual(0);
    });
  });

  describe('Kakuna', () => {
    it('Hang Down does 20', () => {
      const { opponent } = TestUtils.getAll(sim);
      TestUtils.setActive(sim, [new WeedleCRI(), new KakunaCRI()], [CardType.GRASS]);
      sim.dispatch(new AttackAction(1, 'Hang Down'));
      expect(opponent.active.damage).toEqual(20);
    });

    it('Exoskeleton takes 20 off attack damage after Weakness (30 x2 - 20 = 40)', () => {
      const { opponent } = TestUtils.getAll(sim);
      TestUtils.setActive(sim, [new FireAttacker()]);
      TestUtils.setDefending(sim, [new WeedleCRI(), new KakunaCRI()]);
      sim.dispatch(new AttackAction(1, 'Test attack'));
      expect(opponent.active.damage).toEqual(40);
    });

    it('Exoskeleton does not reduce damage below 0', () => {
      const { opponent } = TestUtils.getAll(sim);
      TestUtils.setActive(sim, [new TestPokemon()]);
      TestUtils.setDefending(sim, [new KakunaCRI()]);
      sim.dispatch(new AttackAction(1, 'Test attack'));
      expect(opponent.active.damage).toEqual(0);
    });

    it('Exoskeleton is off while the attacker removes its Abilities (Flutter Mane: 90 Knocks Out 80 HP)', () => {
      const { opponent } = TestUtils.getAll(sim);
      const kakuna = new KakunaCRI();
      TestUtils.setActive(sim, [new FlutterMane()], [CardType.PSYCHIC, CardType.PSYCHIC, CardType.PSYCHIC]);
      TestUtils.setDefending(sim, [kakuna]);
      sim.dispatch(new AttackAction(1, 'Hex Hurl'));
      expect(opponent.discard.cards).toContain(kakuna);
    });

    it('Exoskeleton keeps Kakuna alive against 90 from a Pokémon without an Ability lock (90 - 20 = 70)', () => {
      const { opponent } = TestUtils.getAll(sim);
      const attacker = new TestPokemon();
      attacker.attacks = [{ name: 'Test attack', cost: [], damage: '90', text: '' }];
      TestUtils.setActive(sim, [attacker]);
      TestUtils.setDefending(sim, [new KakunaCRI()]);
      sim.dispatch(new AttackAction(1, 'Test attack'));
      expect(opponent.active.damage).toEqual(70);
    });
  });

  describe('Beedrill ex', () => {
    function beedrillSlotCards(): PokemonCard[] {
      return [new WeedleCRI(), new KakunaCRI(), new BeedrillEx()];
    }

    it('Rumbling Bees does 110 for itself alone', () => {
      const { opponent } = TestUtils.getAll(sim);
      TestUtils.setActive(sim, beedrillSlotCards(), [CardType.GRASS]);
      sim.dispatch(new AttackAction(1, 'Rumbling Bees'));
      expect(opponent.active.damage).toEqual(110);
    });

    it('Rumbling Bees counts every Beedrill and Beedrill ex you have in play', () => {
      const { player, opponent } = TestUtils.getAll(sim);
      TestUtils.setActive(sim, beedrillSlotCards(), [CardType.GRASS]);
      player.bench[0] = TestUtils.pokemonSlot(beedrillSlotCards());
      player.bench[1] = TestUtils.pokemonSlot([new PlainBeedrill()]);
      player.bench[2] = TestUtils.pokemonSlot([new WeedleCRI(), new KakunaCRI()]);
      player.bench[3] = TestUtils.pokemonSlot([new WeedleCRI()]);
      sim.dispatch(new AttackAction(1, 'Rumbling Bees'));
      expect(opponent.active.damage).toEqual(330);
    });

    it('Rumbling Bees does not count the opponent\'s Beedrill', () => {
      const { opponent } = TestUtils.getAll(sim);
      TestUtils.setActive(sim, beedrillSlotCards(), [CardType.GRASS]);
      opponent.bench[0] = TestUtils.pokemonSlot(beedrillSlotCards());
      sim.dispatch(new AttackAction(1, 'Rumbling Bees'));
      expect(opponent.active.damage).toEqual(110);
    });
  });
});
