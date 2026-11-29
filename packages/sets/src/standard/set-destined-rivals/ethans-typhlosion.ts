import {
  AttackEffect,
  CardType,
  Effect,
  PokemonCard,
  Stage,
  State,
  StoreLike,
} from '@ptcg/common';
import { ETHANS_ADVENTURE } from './ethan-utils';

export class EthansTyphlosion extends PokemonCard {
  public stage: Stage = Stage.STAGE_2;

  public evolvesFrom = 'Ethan\'s Quilava';

  public cardTypes: CardType[] = [CardType.FIRE];

  public hp: number = 170;

  public weakness = [{ type: CardType.WATER }];

  public retreat = [CardType.COLORLESS, CardType.COLORLESS];

  public attacks = [
    {
      name: 'Buddy Blast',
      cost: [CardType.FIRE],
      damage: '40+',
      text: 'This attack does 60 more damage for each Ethan\'s Adventure card in your discard pile.',
    },
    {
      name: 'Steam Artillery',
      cost: [CardType.FIRE, CardType.FIRE, CardType.COLORLESS],
      damage: '160',
      text: '',
    },
  ];

  public set: string = 'DRI';

  public name: string = 'Ethan\'s Typhlosion';

  public fullName: string = 'Ethan\'s Typhlosion DRI';

  public reduceEffect(store: StoreLike, state: State, effect: Effect): State {
    if (effect instanceof AttackEffect && effect.attack === this.attacks[0]) {
      const count = effect.player.discard.cards.filter(c => c.name === ETHANS_ADVENTURE).length;
      effect.damage += 60 * count;
    }
    return state;
  }
}
