import {
  AttackEffect,
  CardType,
  CoinFlipPrompt,
  Effect,
  GameMessage,
  PokemonCard,
  Stage,
  State,
  StoreLike,
} from '@ptcg/common';

function* usePowPowPunching(next: Function, store: StoreLike, state: State,
  effect: AttackEffect): IterableIterator<State> {
  const player = effect.player;
  let heads = 0;
  let flip = false;
  do {
    yield store.prompt(state, new CoinFlipPrompt(player.id, GameMessage.COIN_FLIP), result => {
      flip = result;
      heads += flip ? 1 : 0;
      next();
    });
  } while (flip);
  effect.damage += 30 * heads;
  return state;
}

export class TyrogueMEG extends PokemonCard {
  public stage: Stage = Stage.BASIC;

  public cardTypes: CardType[] = [CardType.FIGHTING];

  public hp: number = 30;

  public weakness = [{ type: CardType.PSYCHIC }];

  public retreat = [];

  public attacks = [
    {
      name: 'Pow-Pow Punching',
      cost: [],
      damage: '10+',
      text: 'Flip a coin until you get tails. This attack does 30 more damage for each heads.',
    },
  ];

  public set: string = 'MEG';

  public name: string = 'Tyrogue';

  public fullName: string = 'Tyrogue MEG';

  public reduceEffect(store: StoreLike, state: State, effect: Effect): State {
    if (effect instanceof AttackEffect && effect.attack === this.attacks[0]) {
      const generator = usePowPowPunching(() => generator.next(), store, state, effect);
      return generator.next().value;
    }
    return state;
  }
}
