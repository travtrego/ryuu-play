import {
  CardList,
  ChooseCardsPrompt,
  Effect,
  GameError,
  GameMessage,
  ShuffleDeckPrompt,
  State,
  StateUtils,
  StoreLike,
  TrainerCard,
  TrainerEffect,
  TrainerType,
} from '@ptcg/common';

export class Hassel extends TrainerCard {
  public trainerType: TrainerType = TrainerType.SUPPORTER;

  public set: string = 'TWM';

  public name: string = 'Hassel';

  public fullName: string = 'Hassel TWM';

  public text: string =
    'You can use this card only if any of your Pokémon were Knocked Out during your opponent\'s last turn. ' +
    'Look at the top 8 cards of your deck and put up to 3 of them into your hand. Shuffle the other cards ' +
    'back into your deck.';

  public reduceEffect(store: StoreLike, state: State, effect: Effect): State {
    if (effect instanceof TrainerEffect && effect.trainerCard === this) {
      const player = effect.player;

      if (!StateUtils.wasKnockedOutLastTurn(state, player) || player.deck.cards.length === 0) {
        throw new GameError(GameMessage.CANNOT_PLAY_THIS_CARD);
      }

      const lookedAt = new CardList();
      player.deck.moveTo(lookedAt, 8);

      return store.prompt(
        state,
        new ChooseCardsPrompt(
          player.id,
          GameMessage.CHOOSE_CARD_TO_HAND,
          lookedAt,
          {},
          { min: 0, max: Math.min(3, lookedAt.cards.length), allowCancel: false }
        ),
        selected => {
          lookedAt.moveCardsTo(selected || [], player.hand);
          lookedAt.moveTo(player.deck);
          store.prompt(state, new ShuffleDeckPrompt(player.id), order => {
            player.deck.applyOrder(order);
          });
        }
      );
    }

    return state;
  }
}
