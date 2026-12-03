import {
  AttackAction,
  CardTag,
  CardType,
  ChooseCardsPrompt,
  ChoosePokemonPrompt,
  ConfirmPrompt,
  PlayCardAction,
  PlayerType,
  ResolvePromptAction,
  ShowCardsPrompt,
  Simulator,
  SlotType,
  SpecialCondition,
  Stage,
  SuperType,
} from '@ptcg/common';

import { ArbolivaEx } from '../../../src/standard/set-destined-rivals/arboliva-ex';
import { ChikoritaMEG } from '../../../src/standard/set-mega-evolution/chikorita';
import { UltraBallMEG } from '../../../src/standard/set-mega-evolution/ultra-ball';
import { DollivDLR } from '../../../src/standard/set-delta-reign/dolliv';
import { SmolivDLR } from '../../../src/standard/set-delta-reign/smoliv';
import { Briar } from '../../../src/standard/set-stellar-crown/briar';
import { HoothootSCR } from '../../../src/standard/set-stellar-crown/hoothoot';
import { NoctowlSCR } from '../../../src/standard/set-stellar-crown/noctowl';
import { TealMaskOgerponEx } from '../../../src/standard/set-twilight-masquerade/teal-mask-ogerpon-ex';
import { TestCard } from '../../test-cards/test-card';
import { TestPokemon } from '../../test-cards/test-pokemon';
import { TestUtils } from '../../test-utils';

/** A 400 HP target weak to Grass and resistant to nothing. */
class GrassWeakPokemon extends TestPokemon {
  public weakness = [{ type: CardType.GRASS }];
}

describe('Ogerpon Meganium Arboliva deck cards', () => {
  let sim: Simulator;

  beforeEach(() => {
    sim = TestUtils.createTestSimulator();
    sim.store.state.turn = 5;
  });

  describe('printed stats', () => {
    const fire = [{ type: CardType.FIRE }];

    it('Chikorita MEG, Smoliv, Dolliv and Arboliva ex', () => {
      const chikorita = new ChikoritaMEG();
      expect([chikorita.stage, chikorita.hp, chikorita.cardTypes, chikorita.weakness, chikorita.resistance,
        chikorita.retreat.length]).toEqual([Stage.BASIC, 70, [CardType.GRASS], fire, [], 1]);
      expect(chikorita.attacks).toEqual([{ name: 'Razor Leaf', cost: [CardType.GRASS], damage: '20', text: '' }]);
      expect(chikorita.fullName).toEqual('Chikorita MEG');

      const smoliv = new SmolivDLR();
      expect([smoliv.stage, smoliv.hp, smoliv.cardTypes, smoliv.weakness, smoliv.resistance, smoliv.retreat.length])
        .toEqual([Stage.BASIC, 60, [CardType.GRASS], fire, [], 1]);
      expect(smoliv.attacks).toEqual([{ name: 'Spray Fluid', cost: [CardType.GRASS], damage: '20', text: '' }]);

      const dolliv = new DollivDLR();
      expect([dolliv.stage, dolliv.evolvesFrom, dolliv.hp, dolliv.cardTypes, dolliv.weakness, dolliv.resistance,
        dolliv.retreat.length]).toEqual([Stage.STAGE_1, 'Smoliv', 90, [CardType.GRASS], fire, [], 1]);
      expect(dolliv.attacks).toEqual([{ name: 'Leaf Step', cost: [CardType.GRASS], damage: '40', text: '' }]);

      const arboliva = new ArbolivaEx();
      expect([arboliva.stage, arboliva.evolvesFrom, arboliva.hp, arboliva.cardTypes, arboliva.tags])
        .toEqual([Stage.STAGE_2, 'Dolliv', 310, [CardType.GRASS], [CardTag.POKEMON_EX]]);
      expect([arboliva.weakness, arboliva.resistance, arboliva.retreat.length]).toEqual([fire, [], 2]);
      expect(arboliva.powers).toEqual([]);
      expect(arboliva.attacks.map(a => [a.name, a.cost, a.damage])).toEqual([
        ['Oil Salvo', [CardType.GRASS], ''],
        ['Aroma Shot', [CardType.COLORLESS, CardType.COLORLESS, CardType.COLORLESS], '160'],
      ]);
      expect(arboliva.fullName).toEqual('Arboliva ex DRI');
    });

    it('Hoothoot and Noctowl', () => {
      const lightning = [{ type: CardType.LIGHTNING }];
      const fighting = [{ type: CardType.FIGHTING, value: -30 }];
      const hoothoot = new HoothootSCR();
      expect([hoothoot.stage, hoothoot.hp, hoothoot.cardTypes, hoothoot.weakness, hoothoot.resistance,
        hoothoot.retreat.length]).toEqual([Stage.BASIC, 70, [CardType.COLORLESS], lightning, fighting, 1]);
      expect(hoothoot.attacks.map(a => [a.name, a.cost, a.damage]))
        .toEqual([['Triple Stab', [CardType.COLORLESS], '10×']]);

      const noctowl = new NoctowlSCR();
      expect([noctowl.stage, noctowl.evolvesFrom, noctowl.hp, noctowl.cardTypes, noctowl.weakness,
        noctowl.resistance, noctowl.retreat.length])
        .toEqual([Stage.STAGE_1, 'Hoothoot', 100, [CardType.COLORLESS], lightning, fighting, 1]);
      expect(noctowl.powers.map(p => p.name)).toEqual(['Jewel Seeker']);
      expect(noctowl.attacks).toEqual([
        { name: 'Speed Wing', cost: [CardType.COLORLESS, CardType.COLORLESS], damage: '60', text: '' }]);
    });
  });

  describe('basic attacks', () => {
    it('Razor Leaf 20, Spray Fluid 20, Leaf Step 40, Speed Wing 60', () => {
      const { opponent } = TestUtils.getAll(sim);
      TestUtils.setActive(sim, [new ChikoritaMEG()], [CardType.GRASS]);
      sim.dispatch(new AttackAction(1, 'Razor Leaf'));
      expect(opponent.active.damage).toEqual(20);

      sim = TestUtils.createTestSimulator();
      sim.store.state.turn = 5;
      TestUtils.setActive(sim, [new SmolivDLR(), new DollivDLR()], [CardType.GRASS]);
      sim.dispatch(new AttackAction(1, 'Leaf Step'));
      expect(TestUtils.getAll(sim).opponent.active.damage).toEqual(40);

      sim = TestUtils.createTestSimulator();
      sim.store.state.turn = 5;
      TestUtils.setActive(sim, [new SmolivDLR()], [CardType.GRASS]);
      sim.dispatch(new AttackAction(1, 'Spray Fluid'));
      expect(TestUtils.getAll(sim).opponent.active.damage).toEqual(20);

      sim = TestUtils.createTestSimulator();
      sim.store.state.turn = 5;
      TestUtils.setActive(sim, [new HoothootSCR(), new NoctowlSCR()], [CardType.GRASS, CardType.GRASS]);
      sim.dispatch(new AttackAction(1, 'Speed Wing'));
      expect(TestUtils.getAll(sim).opponent.active.damage).toEqual(60);
    });

    it('Triple Stab does 10 for each of 3 heads', () => {
      const { opponent } = TestUtils.getAll(sim);
      TestUtils.setActive(sim, [new HoothootSCR()], [CardType.COLORLESS]);
      TestUtils.setFlipResults(sim, [true, false, true]);
      sim.dispatch(new AttackAction(1, 'Triple Stab'));
      expect(opponent.active.damage).toEqual(20);
    });

    it('Triple Stab does nothing on 3 tails', () => {
      const { opponent } = TestUtils.getAll(sim);
      TestUtils.setActive(sim, [new HoothootSCR()], [CardType.COLORLESS]);
      TestUtils.setFlipResults(sim, [false, false, false]);
      sim.dispatch(new AttackAction(1, 'Triple Stab'));
      expect(opponent.active.damage).toEqual(0);
    });
  });

  describe('Noctowl Jewel Seeker', () => {
    const board = { player: PlayerType.BOTTOM_PLAYER, slot: SlotType.ACTIVE, index: 0 };

    function setUp(withTera: boolean) {
      const { player } = TestUtils.getAll(sim);
      player.active.pokemons.cards = [new HoothootSCR()];
      player.active.pokemonPlayedTurn = 1;
      if (withTera) {
        player.bench[0].pokemons.cards = [new TealMaskOgerponEx()];
      }
      const ball = new UltraBallMEG();
      const briar = new Briar();
      player.deck.cards = [new TestCard(), ball, new TestCard(), briar];
      player.hand.cards = [new NoctowlSCR()];
      return { player, ball, briar };
    }

    it('with a Tera Pokémon in play, finds up to 2 Trainer cards and shows them', () => {
      const { player, ball, briar } = setUp(true);
      const { opponent } = TestUtils.getAll(sim);
      sim.dispatch(new PlayCardAction(1, 0, board));
      const confirm = TestUtils.lastPrompt(sim, player) as ConfirmPrompt;
      expect(confirm instanceof ConfirmPrompt).toBeTrue();
      sim.dispatch(new ResolvePromptAction(confirm.id, true));
      const choose = TestUtils.lastPrompt(sim, player) as ChooseCardsPrompt;
      expect(choose instanceof ChooseCardsPrompt).toBeTrue();
      expect(choose.options.max).toEqual(2);
      expect(choose.filter).toEqual({ superType: SuperType.TRAINER });
      sim.dispatch(new ResolvePromptAction(choose.id, [ball, briar]));
      const show = TestUtils.lastPrompt(sim, opponent) as ShowCardsPrompt;
      expect(show instanceof ShowCardsPrompt).toBeTrue();
      sim.dispatch(new ResolvePromptAction(show.id, true));
      expect(player.active.getPokemonCard() instanceof NoctowlSCR).toBeTrue();
      expect(player.hand.cards).toEqual([ball, briar]);
      expect(player.deck.cards.length).toEqual(2);
    });

    it('may be declined', () => {
      const { player } = setUp(true);
      sim.dispatch(new PlayCardAction(1, 0, board));
      const confirm = TestUtils.lastPrompt(sim, player) as ConfirmPrompt;
      sim.dispatch(new ResolvePromptAction(confirm.id, false));
      expect(player.active.getPokemonCard() instanceof NoctowlSCR).toBeTrue();
      expect(player.hand.cards).toEqual([]);
      expect(player.deck.cards.length).toEqual(4);
    });

    it('does nothing without a Tera Pokémon in play', () => {
      const { player } = setUp(false);
      sim.dispatch(new PlayCardAction(1, 0, board));
      expect(player.active.getPokemonCard() instanceof NoctowlSCR).toBeTrue();
      expect(TestUtils.lastPrompt(sim, player)).toBeUndefined();
      expect(player.deck.cards.length).toEqual(4);
    });
  });

  describe('Arboliva ex', () => {
    function arboliva(): ArbolivaEx[] {
      return [new ArbolivaEx()];
    }

    function chooseAll(targets: Array<'active' | number>) {
      const { player, opponent } = TestUtils.getAll(sim);
      for (const t of targets) {
        const prompt = TestUtils.lastPrompt(sim, player) as ChoosePokemonPrompt;
        expect(prompt instanceof ChoosePokemonPrompt).toBeTrue();
        const slot = t === 'active' ? opponent.active : opponent.bench[t];
        sim.dispatch(new ResolvePromptAction(prompt.id, [slot]));
      }
    }

    it('Oil Salvo: 20 per choice, any split, no Weakness on the Active', () => {
      const { opponent } = TestUtils.getAll(sim);
      TestUtils.setActive(sim, arboliva(), [CardType.GRASS]);
      TestUtils.setDefending(sim, [new GrassWeakPokemon()]);
      opponent.bench[0].pokemons.cards = [new GrassWeakPokemon()];
      opponent.bench[1].pokemons.cards = [new TestPokemon()];
      sim.dispatch(new AttackAction(1, 'Oil Salvo'));
      chooseAll(['active', 0, 'active', 0, 'active', 1]);
      expect(opponent.active.damage).toEqual(60);
      expect(opponent.bench[0].damage).toEqual(40);
      expect(opponent.bench[1].damage).toEqual(20);
    });

    it('Oil Salvo can put all 120 on one Benched Pokémon', () => {
      const { opponent } = TestUtils.getAll(sim);
      TestUtils.setActive(sim, arboliva(), [CardType.GRASS]);
      opponent.bench[2].pokemons.cards = [new TestPokemon()];
      sim.dispatch(new AttackAction(1, 'Oil Salvo'));
      chooseAll([2, 2, 2, 2, 2, 2]);
      expect(opponent.active.damage).toEqual(0);
      expect(opponent.bench[2].damage).toEqual(120);
    });

    it('Aroma Shot does 160 and Arboliva ex recovers from all Special Conditions', () => {
      const { player, opponent } = TestUtils.getAll(sim);
      TestUtils.setActive(sim, arboliva(), [CardType.GRASS, CardType.GRASS, CardType.GRASS]);
      player.active.addSpecialCondition(SpecialCondition.POISONED);
      player.active.addSpecialCondition(SpecialCondition.CONFUSED);
      TestUtils.setFlipResults(sim, [true]); // Confusion check
      sim.dispatch(new AttackAction(1, 'Aroma Shot'));
      expect(opponent.active.damage).toEqual(160);
      expect(player.active.specialConditions).toEqual([]);
    });
  });
});
