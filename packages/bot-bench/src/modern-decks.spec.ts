import { Action, BotAi, BotAiFactory, CardManager, DeckAnalyser, State } from '@ptcg/common';
import { MODERN_STANDARD_NAME } from '@ptcg/sets';
import { SimpleBot } from '@ptcg/simple-bot';

type ExplainingAi = BotAi & { explainLastAction(): string | undefined };
import { registerCardSets } from './card-setup';
import { benchDecks, findDeck, modernBenchDecks } from './decks';
import { rulesForDecks } from './benchmark';
import { GameSeat, playGame } from './headless-game';

/** Wraps SimpleBot so a test can read the "Why?" reason of every action. */
class ReasonRecorder extends BotAiFactory {
  public reasons: string[] = [];
  private inner: SimpleBot;

  constructor(name: string) {
    super(name);
    this.inner = new SimpleBot(name);
  }

  public createBotAi(playerId: number, deck: string[] | null): BotAi {
    const ai = this.inner.createBotAi(playerId, deck) as ExplainingAi;
    const reasons = this.reasons;
    return {
      decodeNextAction(state: State): Action | undefined {
        const action = ai.decodeNextAction(state);
        const reason = ai.explainLastAction();
        if (action !== undefined && reason) {
          reasons.push(reason);
        }
        return action;
      }
    } as BotAi;
  }
}

describe('Modern Standard bench decks', () => {

  beforeAll(() => {
    registerCardSets();
  });

  it('every modern deck is a valid 60-card deck in the modern Standard format', () => {
    const cardManager = CardManager.getInstance();
    for (const deck of modernBenchDecks) {
      expect(deck.cards.length).withContext(deck.name).toBe(60);
      deck.cards.forEach(name => expect(cardManager.isCardDefined(name)).withContext(name).toBeTrue());
      const analyser = new DeckAnalyser(deck.cards);
      expect(analyser.isValid()).withContext(deck.name).toBeTrue();
      expect(analyser.getDeckFormats().map(f => f.name)).withContext(deck.name).toContain(MODERN_STANDARD_NAME);
    }
  });

  it('modern decks are not in the default (older-era) pool', () => {
    modernBenchDecks.forEach(d => expect(benchDecks).not.toContain(d));
    expect(findDeck('sv-tr-mewtwo').era).toBe('sv');
  });

  it('plays modern decks under today\'s rules and older decks under the defaults', () => {
    const tr = findDeck('sv-tr-mewtwo');
    const old = benchDecks[0];
    expect(rulesForDecks(tr, tr).firstTurnAttack).toBeFalse();
    expect(rulesForDecks(tr, tr).firstTurnUseSupporter).toBeFalse();
    expect(rulesForDecks(old, old).firstTurnAttack).toBeTrue();
    expect(rulesForDecks(tr, old).firstTurnAttack).toBeTrue();
  });

  ['sv-tr-mewtwo', 'sv-dragapult', 'sv-dragapult-dusknoir', 'sv-dragapult-blaziken', 'sv-alakazam', 'sv-ns-zoroark',
    'sv-mega-excadrill', 'sv-slowking', 'sv-festival-lead', 'sv-basic-box', 'sv-dhelmise',
    'sv-ogerpon-meganium', 'sv-mega-lucario', 'sv-lopunny', 'sv-greninja', 'sv-dragapult-dudunsparce',
    'sv-rockets-honchkrow', 'sv-alakazam-dusknoir', 'sv-cynthias-garchomp',
    'sv-sharpedo-toxtricity', 'sv-lucario-hariyama', 'sv-mega-golisopod',
    'sv-grimmsnarl-froslass', 'sv-talonflame-dusknoir', 'sv-mega-greninja',
    'sv-ethans-typhlosion', 'sv-toucannon', 'sv-igglybuff', 'sv-beedrill',
    'sv-ogerpon-arboliva'].forEach(name => (
    // Dhelmise seed 2 is a real 2-turn game (a lone 30 HP Poltchageist is Knocked
    // Out on turn 2, 0 errors), too short to check the "Why?" notes; seed 4 instead.
    name === 'sv-dhelmise' ? [1, 3, 4] : [1, 2, 3]).forEach(seed => {
    it(`plays a ${name} mirror to a normal finish, with reasons (seed ${seed})`, () => {
      const deck = findDeck(name);
      const a = new ReasonRecorder('a');
      const b = new ReasonRecorder('b');
      const seats: [GameSeat, GameSeat] = [
        { name: 'a', bot: a, deck: deck.cards },
        { name: 'b', bot: b, deck: deck.cards }
      ];
      const result = playGame(seats, seed, {}, rulesForDecks(deck, deck));
      expect(result.error).toBeUndefined();
      expect(['win', 'draw']).toContain(result.outcome);
      expect(result.invalidMoves).toEqual([0, 0]);
      expect(a.reasons.length + b.reasons.length).toBeGreaterThan(10);
    });
  }));

  it('uses Talonflame ex\'s Excited Dive from the hand, with a "Why?" naming the card', () => {
    const deck = findDeck('sv-talonflame-dusknoir');
    const reasons: string[] = [];
    [1, 2, 3].forEach(seed => {
      const a = new ReasonRecorder('a');
      const b = new ReasonRecorder('b');
      const seats: [GameSeat, GameSeat] = [
        { name: 'a', bot: a, deck: deck.cards },
        { name: 'b', bot: b, deck: deck.cards }
      ];
      playGame(seats, seed, {}, rulesForDecks(deck, deck));
      reasons.push(...a.reasons, ...b.reasons);
    });
    expect(reasons.some(r => r.includes('Used Talonflame ex\'s Excited Dive'))).toBeTrue();
  });
  it('uses Mega Greninja ex\'s Mortal Shuriken, with a "Why?" naming the card', () => {
    const deck = findDeck('sv-mega-greninja');
    const reasons: string[] = [];
    [1, 2, 3, 4, 5, 6].forEach(seed => {
      const a = new ReasonRecorder('a');
      const b = new ReasonRecorder('b');
      const seats: [GameSeat, GameSeat] = [
        { name: 'a', bot: a, deck: deck.cards },
        { name: 'b', bot: b, deck: deck.cards }
      ];
      playGame(seats, seed, {}, rulesForDecks(deck, deck));
      reasons.push(...a.reasons, ...b.reasons);
    });
    expect(reasons.some(r => r.includes('Mortal Shuriken'))).toBeTrue();
  });
  it('uses Ethan\'s Typhlosion\'s Buddy Blast and Ethan\'s Quilava\'s Bonded by the Journey', () => {
    const deck = findDeck('sv-ethans-typhlosion');
    const reasons: string[] = [];
    [1, 2, 3, 4, 5, 6].forEach(seed => {
      const a = new ReasonRecorder('a');
      const b = new ReasonRecorder('b');
      const seats: [GameSeat, GameSeat] = [
        { name: 'a', bot: a, deck: deck.cards },
        { name: 'b', bot: b, deck: deck.cards }
      ];
      playGame(seats, seed, {}, rulesForDecks(deck, deck));
      reasons.push(...a.reasons, ...b.reasons);
    });
    expect(reasons.some(r => r.includes('Buddy Blast'))).toBeTrue();
    expect(reasons.some(r => r.includes('Bonded by the Journey'))).toBeTrue();
  });
  it('uses Toucannon\'s Feather Rondo and Aerial Draw', () => {
    const deck = findDeck('sv-toucannon');
    const reasons: string[] = [];
    [1, 2, 3, 4, 5, 6].forEach(seed => {
      const a = new ReasonRecorder('a');
      const b = new ReasonRecorder('b');
      const seats: [GameSeat, GameSeat] = [
        { name: 'a', bot: a, deck: deck.cards },
        { name: 'b', bot: b, deck: deck.cards }
      ];
      playGame(seats, seed, {}, rulesForDecks(deck, deck));
      reasons.push(...a.reasons, ...b.reasons);
    });
    expect(reasons.some(r => r.includes('Feather Rondo'))).toBeTrue();
    expect(reasons.some(r => r.includes('Aerial Draw'))).toBeTrue();
  });
  it('uses Igglybuff\'s Bouncy Circle and Ethan\'s Pichu\'s Zapping Draw', () => {
    const deck = findDeck('sv-igglybuff');
    const reasons: string[] = [];
    [1, 2, 3, 4, 5, 6].forEach(seed => {
      const a = new ReasonRecorder('a');
      const b = new ReasonRecorder('b');
      const seats: [GameSeat, GameSeat] = [
        { name: 'a', bot: a, deck: deck.cards },
        { name: 'b', bot: b, deck: deck.cards }
      ];
      playGame(seats, seed, {}, rulesForDecks(deck, deck));
      reasons.push(...a.reasons, ...b.reasons);
    });
    expect(reasons.some(r => r.includes('Bouncy Circle'))).toBeTrue();
    expect(reasons.some(r => r.includes('Zapping Draw'))).toBeTrue();
  });
  it('uses Beedrill ex\'s Rumbling Bees', () => {
    const deck = findDeck('sv-beedrill');
    const reasons: string[] = [];
    [1, 2, 3, 4, 5, 6].forEach(seed => {
      const a = new ReasonRecorder('a');
      const b = new ReasonRecorder('b');
      const seats: [GameSeat, GameSeat] = [
        { name: 'a', bot: a, deck: deck.cards },
        { name: 'b', bot: b, deck: deck.cards }
      ];
      playGame(seats, seed, {}, rulesForDecks(deck, deck));
      reasons.push(...a.reasons, ...b.reasons);
    });
    expect(reasons.some(r => r.includes('Rumbling Bees'))).toBeTrue();
  });
  it('uses Arboliva ex\'s attacks in the Ogerpon Meganium Arboliva deck', () => {
    const deck = findDeck('sv-ogerpon-arboliva');
    const reasons: string[] = [];
    [1, 2, 3, 4, 5, 6].forEach(seed => {
      const a = new ReasonRecorder('a');
      const b = new ReasonRecorder('b');
      const seats: [GameSeat, GameSeat] = [
        { name: 'a', bot: a, deck: deck.cards },
        { name: 'b', bot: b, deck: deck.cards }
      ];
      playGame(seats, seed, {}, rulesForDecks(deck, deck));
      reasons.push(...a.reasons, ...b.reasons);
    });
    expect(reasons.some(r => r.includes('Oil Salvo') || r.includes('Aroma Shot'))).toBeTrue();
  });
});
