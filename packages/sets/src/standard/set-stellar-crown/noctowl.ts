import {
  CardTag,
  CardType,
  ChooseCardsPrompt,
  ConfirmPrompt,
  Effect,
  EvolveEffect,
  GameMessage,
  PlayerType,
  PokemonCard,
  PowerEffect,
  PowerType,
  ShowCardsPrompt,
  ShuffleDeckPrompt,
  Stage,
  State,
  StateUtils,
  StoreLike,
  SuperType,
} from '@ptcg/common';

/** Noctowl — Stellar Crown 115. */
export class NoctowlSCR extends PokemonCard {
  public stage: Stage = Stage.STAGE_1;

  public evolvesFrom: string = 'Hoothoot';

  public cardTypes: CardType[] = [CardType.COLORLESS];

  public hp: number = 100;

  public weakness = [{ type: CardType.LIGHTNING }];

  public resistance = [{ type: CardType.FIGHTING, value: -30 }];

  public retreat = [CardType.COLORLESS];

  public powers = [
    {
      name: 'Jewel Seeker',
      powerType: PowerType.ABILITY,
      text: 'Once during your turn, when you play this Pokémon from your hand to evolve 1 of your Pokémon, ' +
        'if you have any Tera Pokémon in play, you may search your deck for up to 2 Trainer cards, reveal them, and put ' +
        'them into your hand. Then, shuffle your deck.',
    },
  ];

  public attacks = [
    { name: 'Speed Wing', cost: [CardType.COLORLESS, CardType.COLORLESS], damage: '60', text: '' },
  ];

  public set: string = 'SCR';

  public name: string = 'Noctowl';

  public fullName: string = 'Noctowl SCR';

  public reduceEffect(store: StoreLike, state: State, effect: Effect): State {
    if (effect instanceof EvolveEffect && effect.pokemonCard === this) {
      const player = effect.player;
      // Only when played from the hand (Rare Candy also plays it from the hand).
      if (!player.hand.cards.includes(this) || player.deck.cards.length === 0) {
        return state;
      }
      let hasTera = false;
      player.forEachPokemon(PlayerType.BOTTOM_PLAYER, (slot, card) => {
        if (card.tags.includes(CardTag.TERA)) {
          hasTera = true;
        }
      });
      if (!hasTera) {
        return state;
      }
      try {
        store.reduceEffect(state, new PowerEffect(player, this.powers[0], this));
      } catch {
        return state;
      }
      return store.prompt(state, new ConfirmPrompt(player.id, GameMessage.WANT_TO_USE_ABILITY), result => {
        if (!result) {
          return;
        }
        store.prompt(state, new ChooseCardsPrompt(
          player.id,
          GameMessage.CHOOSE_CARD_TO_HAND,
          player.deck,
          { superType: SuperType.TRAINER },
          { min: 0, max: 2, allowCancel: false }
        ), selected => {
          const cards = selected || [];
          player.deck.moveCardsTo(cards, player.hand);
          const shuffle = () => {
            store.prompt(state, new ShuffleDeckPrompt(player.id), order => {
              player.deck.applyOrder(order);
            });
          };
          if (cards.length === 0) {
            shuffle();
            return;
          }
          const opponent = StateUtils.getOpponent(state, player);
          store.prompt(state, new ShowCardsPrompt(opponent.id, GameMessage.CARDS_SHOWED_BY_THE_OPPONENT, cards),
            () => shuffle());
        });
      });
    }

    return state;
  }
}
