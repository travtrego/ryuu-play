import {
  Card,
  CardList,
  CardTarget,
  CardType,
  ChooseCardsPrompt,
  ChoosePokemonPrompt,
  Effect,
  EnergyCard,
  EnergyType,
  GameError,
  GameMessage,
  PlayerType,
  PokemonSlot,
  SelectPrompt,
  SlotType,
  State,
  StateUtils,
  StoreLike,
  TrainerCard,
  TrainerEffect,
  TrainerType,
} from '@ptcg/common';

function isBasicFireEnergy(card: Card): boolean {
  return card instanceof EnergyCard && card.energyType === EnergyType.BASIC && card.provides.includes(CardType.FIRE);
}

/** The Pokémon Tools and Special Energy attached to a Pokémon: what Blowtorch can discard from it. */
export function blowtorchTargetsOn(slot: PokemonSlot): Card[] {
  return [
    ...slot.getTools(),
    ...slot.energies.cards.filter(c => c.energyType === EnergyType.SPECIAL),
  ];
}

function* playCard(next: Function, store: StoreLike, state: State, self: Blowtorch,
  effect: TrainerEffect): IterableIterator<State> {
  const player = effect.player;
  const opponent = StateUtils.getOpponent(state, player);

  const fireInHand = player.hand.cards.filter(c => c !== self && isBasicFireEnergy(c));
  if (fireInHand.length === 0) {
    throw new GameError(GameMessage.CANNOT_PLAY_THIS_CARD);
  }

  const blocked: CardTarget[] = [];
  let hasPokemonTarget = false;
  opponent.forEachPokemon(PlayerType.TOP_PLAYER, (slot, card, target) => {
    if (blowtorchTargetsOn(slot).length > 0) {
      hasPokemonTarget = true;
    } else {
      blocked.push(target);
    }
  });
  const stadium = StateUtils.getStadiumCard(state);
  if (!hasPokemonTarget && stadium === undefined) {
    throw new GameError(GameMessage.CANNOT_PLAY_THIS_CARD);
  }

  // Discard this card only once everything is chosen.
  effect.preventDefault = true;

  const handTemp = new CardList();
  handTemp.cards = fireInHand;
  let energy: Card[] = [];
  yield store.prompt(state, new ChooseCardsPrompt(
    player.id,
    GameMessage.CHOOSE_CARD_TO_DISCARD,
    handTemp,
    {},
    { min: 1, max: 1, allowCancel: true }
  ), selected => {
    energy = selected || [];
    next();
  });
  if (energy.length === 0) {
    return state;
  }

  let discardStadium = !hasPokemonTarget;
  if (hasPokemonTarget && stadium !== undefined) {
    yield store.prompt(state, new SelectPrompt(
      player.id,
      GameMessage.CHOOSE_OPTION,
      ['Discard a Pokémon Tool or Special Energy', 'Discard ' + stadium.name],
      { allowCancel: false }
    ), choice => {
      discardStadium = choice === 1;
      next();
    });
  }

  if (discardStadium) {
    player.hand.moveCardTo(self, player.discard);
    player.hand.moveCardsTo(energy, player.discard);
    for (const owner of state.players) {
      if (owner.stadium.cards.length > 0) {
        owner.stadium.moveTo(owner.discard);
      }
    }
    return state;
  }

  let targets: PokemonSlot[] = [];
  yield store.prompt(state, new ChoosePokemonPrompt(
    player.id,
    GameMessage.CHOOSE_POKEMON_TO_DISCARD_CARDS,
    PlayerType.TOP_PLAYER,
    [SlotType.ACTIVE, SlotType.BENCH],
    { allowCancel: true, blocked }
  ), results => {
    targets = results || [];
    next();
  });
  if (targets.length === 0) {
    return state;
  }

  const target = targets[0];
  const options = new CardList();
  options.cards = blowtorchTargetsOn(target);
  let cards: Card[] = options.cards.slice(0, 1);
  if (options.cards.length > 1) {
    yield store.prompt(state, new ChooseCardsPrompt(
      player.id,
      GameMessage.CHOOSE_CARD_TO_DISCARD,
      options,
      {},
      { min: 1, max: 1, allowCancel: false }
    ), selected => {
      cards = selected && selected.length > 0 ? selected : options.cards.slice(0, 1);
      next();
    });
  }

  player.hand.moveCardTo(self, player.discard);
  player.hand.moveCardsTo(energy, player.discard);
  target.moveCardsTo(cards, opponent.discard);
  return state;
}

export class Blowtorch extends TrainerCard {
  public trainerType: TrainerType = TrainerType.ITEM;

  public set: string = 'PFL';

  public name: string = 'Blowtorch';

  public fullName: string = 'Blowtorch PFL';

  public text: string =
    'You can use this card only if you discard a Basic R Energy card from your hand. Discard a Pokémon Tool or ' +
    'Special Energy from 1 of your opponent\'s Pokémon, or discard a Stadium in play.';

  public reduceEffect(store: StoreLike, state: State, effect: Effect): State {
    if (effect instanceof TrainerEffect && effect.trainerCard === this) {
      const generator = playCard(() => generator.next(), store, state, this, effect);
      return generator.next().value;
    }
    return state;
  }
}
