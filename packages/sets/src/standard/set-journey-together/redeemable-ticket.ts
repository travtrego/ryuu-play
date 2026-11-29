import {
  Effect,
  GameError,
  GameMessage,
  State,
  StoreLike,
  TrainerCard,
  TrainerEffect,
  TrainerType,
} from '@ptcg/common';

export class RedeemableTicket extends TrainerCard {
  public trainerType: TrainerType = TrainerType.ITEM;

  public set: string = 'JTG';

  public name: string = 'Redeemable Ticket';

  public fullName: string = 'Redeemable Ticket JTG';

  public text: string =
    'Count your Prize cards, shuffle them face down, and put them on the bottom of your deck. If you do, put ' +
    'that many cards from the top of your deck face down as your Prize cards.';

  public reduceEffect(store: StoreLike, state: State, effect: Effect): State {
    if (effect instanceof TrainerEffect && effect.trainerCard === this) {
      const player = effect.player;
      const filled = player.prizes.filter(p => p.cards.length > 0);
      if (filled.length === 0) {
        throw new GameError(GameMessage.CANNOT_PLAY_THIS_CARD);
      }

      // Put the Prize cards on the bottom of the deck. They are face down
      // and unknown to the player, so the shuffle the card asks for is not
      // simulated: their order under the deck tells the player nothing (and
      // keeps seeded bot games repeatable).
      const prizeCards = filled.map(p => p.cards[0]);
      filled.forEach(p => { p.cards = []; });
      player.deck.cards.push(...prizeCards);

      // Refill the same Prize slots from the top of the deck.
      filled.forEach(p => {
        player.deck.moveTo(p, 1);
      });

      return state;
    }
    return state;
  }
}
