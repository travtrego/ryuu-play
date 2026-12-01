import {
  AttackAction,
  CardType,
  ChoosePokemonPrompt,
  PlayCardAction,
  ResolvePromptAction,
  Simulator,
  Stage,
} from '@ptcg/common';

import { Igglybuff30C } from '../../../src/standard/set-30th-celebration/igglybuff';
import { EthansPichu } from '../../../src/standard/set-destined-rivals/ethans-pichu';
import { TyrogueMEG } from '../../../src/standard/set-mega-evolution/tyrogue';
import { PokemonCatcherPOR } from '../../../src/standard/set-perfect-order/pokemon-catcher';
import { ToolScrapperASC } from '../../../src/standard/set-ascended-heroes/tool-scrapper';
import { Budew } from '../../../src/standard/set-ascended-heroes/budew';
import { AirBalloon } from '../../../src/standard/set-ascended-heroes/air-balloon';
import { ExpertBelt } from '../../../src/standard/set-diamond-and-pearl/expert-belt';
import { TestPokemon } from '../../test-cards/test-pokemon';
import { TestUtils } from '../../test-utils';

describe('Igglybuff deck cards', () => {
  let sim: Simulator;

  beforeEach(() => {
    sim = TestUtils.createTestSimulator();
    sim.store.state.turn = 5;
  });

  describe('printed stats', () => {
    it('Igglybuff, Ethan\'s Pichu and Tyrogue', () => {
      const igglybuff = new Igglybuff30C();
      expect([igglybuff.stage, igglybuff.hp, igglybuff.cardTypes]).toEqual([Stage.BASIC, 30, [CardType.COLORLESS]]);
      expect(igglybuff.weakness).toEqual([{ type: CardType.FIGHTING }]);
      expect(igglybuff.resistance).toEqual([]);
      expect(igglybuff.retreat).toEqual([]);
      expect(igglybuff.attacks[0].cost).toEqual([]);
      expect(igglybuff.fullName).toEqual('Igglybuff 30C');

      const pichu = new EthansPichu();
      expect([pichu.stage, pichu.hp, pichu.cardTypes]).toEqual([Stage.BASIC, 30, [CardType.LIGHTNING]]);
      expect(pichu.weakness).toEqual([{ type: CardType.FIGHTING }]);
      expect(pichu.resistance).toEqual([]);
      expect(pichu.retreat).toEqual([]);
      expect(pichu.attacks[0].cost).toEqual([]);

      const tyrogue = new TyrogueMEG();
      expect([tyrogue.stage, tyrogue.hp, tyrogue.cardTypes]).toEqual([Stage.BASIC, 30, [CardType.FIGHTING]]);
      expect(tyrogue.weakness).toEqual([{ type: CardType.PSYCHIC }]);
      expect(tyrogue.resistance).toEqual([]);
      expect(tyrogue.retreat).toEqual([]);
      expect(tyrogue.attacks[0].cost).toEqual([]);
      expect(tyrogue.powers).toEqual([]);
    });
  });

  describe('Igglybuff', () => {
    it('Bouncy Circle does 30 for each Benched Pokémon with a maximum HP of 30', () => {
      const { player, opponent } = TestUtils.getAll(sim);
      TestUtils.setActive(sim, [new Igglybuff30C()]);
      player.bench[0] = TestUtils.pokemonSlot([new EthansPichu()]);
      player.bench[1] = TestUtils.pokemonSlot([new TyrogueMEG()]);
      player.bench[2] = TestUtils.pokemonSlot([new Budew()]);
      player.bench[3] = TestUtils.pokemonSlot([new TestPokemon()]);
      sim.dispatch(new AttackAction(1, 'Bouncy Circle'));
      expect(opponent.active.damage).toEqual(90);
    });

    it('Bouncy Circle does not count the Active Pokémon or the opponent\'s Bench', () => {
      const { player, opponent } = TestUtils.getAll(sim);
      TestUtils.setActive(sim, [new Igglybuff30C()]);
      player.bench[0] = TestUtils.pokemonSlot([new Igglybuff30C()]);
      opponent.bench[0] = TestUtils.pokemonSlot([new EthansPichu()]);
      opponent.bench[1] = TestUtils.pokemonSlot([new TyrogueMEG()]);
      sim.dispatch(new AttackAction(1, 'Bouncy Circle'));
      expect(opponent.active.damage).toEqual(30);
    });

    it('Bouncy Circle does nothing with an empty Bench', () => {
      const { opponent } = TestUtils.getAll(sim);
      TestUtils.setActive(sim, [new Igglybuff30C()]);
      sim.dispatch(new AttackAction(1, 'Bouncy Circle'));
      expect(opponent.active.damage).toEqual(0);
    });

    it('Bouncy Circle counts maximum HP after effects (a +20 HP Tool makes 50)', () => {
      const { player, opponent } = TestUtils.getAll(sim);
      TestUtils.setActive(sim, [new Igglybuff30C()]);
      player.bench[0] = TestUtils.pokemonSlot([new EthansPichu()], [], [new ExpertBelt()]);
      player.bench[1] = TestUtils.pokemonSlot([new TyrogueMEG()], [], [new AirBalloon()]);
      sim.dispatch(new AttackAction(1, 'Bouncy Circle'));
      expect(opponent.active.damage).toEqual(30);
    });
  });

  describe('Ethan\'s Pichu', () => {
    it('Zapping Draw does 30 and draws a card', () => {
      const { player, opponent } = TestUtils.getAll(sim);
      TestUtils.setActive(sim, [new EthansPichu()]);
      sim.dispatch(new AttackAction(1, 'Zapping Draw'));
      expect(opponent.active.damage).toEqual(30);
      expect(player.hand.cards.length).toEqual(1);
      expect(player.deck.cards.length).toEqual(49);
    });

    it('Zapping Draw still does damage with an empty deck', () => {
      const { player, opponent } = TestUtils.getAll(sim);
      TestUtils.setActive(sim, [new EthansPichu()]);
      player.deck.cards = [];
      sim.dispatch(new AttackAction(1, 'Zapping Draw'));
      expect(opponent.active.damage).toEqual(30);
      expect(player.hand.cards.length).toEqual(0);
    });
  });

  describe('Tyrogue', () => {
    it('Pow-Pow Punching does 10 plus 30 for each heads until tails', () => {
      const { opponent } = TestUtils.getAll(sim);
      TestUtils.setActive(sim, [new TyrogueMEG()]);
      TestUtils.setFlipResults(sim, [true, true, false]);
      sim.dispatch(new AttackAction(1, 'Pow-Pow Punching'));
      expect(opponent.active.damage).toEqual(70);
    });

    it('Pow-Pow Punching does 10 on a first tails', () => {
      const { opponent } = TestUtils.getAll(sim);
      TestUtils.setActive(sim, [new TyrogueMEG()]);
      TestUtils.setFlipResults(sim, [false]);
      sim.dispatch(new AttackAction(1, 'Pow-Pow Punching'));
      expect(opponent.active.damage).toEqual(10);
    });
  });

  describe('Pokémon Catcher POR', () => {
    it('on heads switches in 1 of the opponent\'s Benched Pokémon', () => {
      const { player, opponent } = TestUtils.getAll(sim);
      const benched = new TestPokemon();
      opponent.bench[0] = TestUtils.pokemonSlot([benched]);
      const catcher = new PokemonCatcherPOR();
      expect([catcher.name, catcher.fullName]).toEqual(['Pokémon Catcher', 'Pokémon Catcher POR']);
      player.hand.cards = [catcher];
      TestUtils.setFlipResults(sim, [true]);
      sim.dispatch(new PlayCardAction(1, 0, TestUtils.target(sim)));
      const prompt = TestUtils.lastPrompt(sim, player) as ChoosePokemonPrompt;
      sim.dispatch(new ResolvePromptAction(prompt.id, [opponent.bench[0]]));
      expect(opponent.active.getPokemonCard()).toBe(benched);
      expect(player.discard.cards).toContain(catcher);
    });

    it('on tails does nothing', () => {
      const { player, opponent } = TestUtils.getAll(sim);
      const active = opponent.active.getPokemonCard();
      opponent.bench[0] = TestUtils.pokemonSlot([new TestPokemon()]);
      player.hand.cards = [new PokemonCatcherPOR()];
      TestUtils.setFlipResults(sim, [false]);
      sim.dispatch(new PlayCardAction(1, 0, TestUtils.target(sim)));
      expect(opponent.active.getPokemonCard()).toBe(active);
      expect(player.hand.cards.length).toEqual(0);
    });
  });

  describe('Tool Scrapper ASC', () => {
    it('discards up to 2 Pokémon Tools from either side', () => {
      const { player, opponent } = TestUtils.getAll(sim);
      const scrapper = new ToolScrapperASC();
      expect(scrapper.fullName).toEqual('Tool Scrapper ASC');
      const myTool = new AirBalloon();
      const theirTool = new ExpertBelt();
      player.bench[0] = TestUtils.pokemonSlot([new TestPokemon()], [], [myTool]);
      opponent.active.trainers.cards = [theirTool];
      player.hand.cards = [scrapper];
      sim.dispatch(new PlayCardAction(1, 0, TestUtils.target(sim)));
      const prompt = TestUtils.lastPrompt(sim, player) as ChoosePokemonPrompt;
      expect(prompt.options.max).toEqual(2);
      sim.dispatch(new ResolvePromptAction(prompt.id, [player.bench[0], opponent.active]));
      expect(player.discard.cards).toContain(myTool);
      expect(opponent.discard.cards).toContain(theirTool);
      expect(player.discard.cards).toContain(scrapper);
    });
  });
});
