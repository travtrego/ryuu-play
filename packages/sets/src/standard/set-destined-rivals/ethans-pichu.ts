import {
  AttackEffect,
  CardType,
  Effect,
  PokemonCard,
  Stage,
  State,
  StoreLike,
} from '@ptcg/common';

export class EthansPichu extends PokemonCard {
  public stage: Stage = Stage.BASIC;

  public cardTypes: CardType[] = [CardType.LIGHTNING];

  public hp: number = 30;

  public weakness = [{ type: CardType.FIGHTING }];

  public retreat = [];

  public attacks = [
    {
      name: 'Zapping Draw',
      cost: [],
      damage: '30',
      text: 'Draw a card.',
    },
  ];

  public set: string = 'DRI';

  public name: string = 'Ethan\'s Pichu';

  public fullName: string = 'Ethan\'s Pichu DRI';

  public reduceEffect(store: StoreLike, state: State, effect: Effect): State {
    if (effect instanceof AttackEffect && effect.attack === this.attacks[0]) {
      effect.player.deck.moveTo(effect.player.hand, 1);
    }
    return state;
  }
}
