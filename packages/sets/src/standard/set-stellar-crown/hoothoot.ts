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

/** Hoothoot — Stellar Crown 114. */
export class HoothootSCR extends PokemonCard {
  public stage: Stage = Stage.BASIC;

  public cardTypes: CardType[] = [CardType.COLORLESS];

  public hp: number = 70;

  public weakness = [{ type: CardType.LIGHTNING }];

  public resistance = [{ type: CardType.FIGHTING, value: -30 }];

  public retreat = [CardType.COLORLESS];

  public attacks = [
    {
      name: 'Triple Stab',
      cost: [CardType.COLORLESS],
      damage: '10×',
      text: 'Flip 3 coins. This attack does 10 damage for each heads.',
    },
  ];

  public set: string = 'SCR';

  public name: string = 'Hoothoot';

  public fullName: string = 'Hoothoot SCR';

  public reduceEffect(store: StoreLike, state: State, effect: Effect): State {
    if (effect instanceof AttackEffect && effect.attack === this.attacks[0]) {
      const player = effect.player;
      return store.prompt(state, [
        new CoinFlipPrompt(player.id, GameMessage.COIN_FLIP),
        new CoinFlipPrompt(player.id, GameMessage.COIN_FLIP),
        new CoinFlipPrompt(player.id, GameMessage.COIN_FLIP),
      ], results => {
        const heads = results.filter(r => !!r).length;
        effect.damage = 10 * heads;
      });
    }
    return state;
  }
}
