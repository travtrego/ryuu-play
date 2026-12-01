import {
  AttackEffect,
  CardType,
  CheckHpEffect,
  Effect,
  PokemonCard,
  Stage,
  State,
  StoreLike,
} from '@ptcg/common';

export class Igglybuff30C extends PokemonCard {
  public stage: Stage = Stage.BASIC;

  public cardTypes: CardType[] = [CardType.COLORLESS];

  public hp: number = 30;

  public weakness = [{ type: CardType.FIGHTING }];

  public retreat = [];

  public attacks = [
    {
      name: 'Bouncy Circle',
      cost: [],
      damage: '30×',
      text: 'This attack does 30 damage for each of your Benched Pokémon that has a maximum HP of 30.',
    },
  ];

  public set: string = '30C';

  public name: string = 'Igglybuff';

  public fullName: string = 'Igglybuff 30C';

  public reduceEffect(store: StoreLike, state: State, effect: Effect): State {
    if (effect instanceof AttackEffect && effect.attack === this.attacks[0]) {
      const player = effect.player;
      let count = 0;
      player.bench.forEach(slot => {
        if (slot.pokemons.cards.length === 0) {
          return;
        }
        // "Maximum HP" is the HP after effects that change it (CheckHpEffect).
        const checkHp = new CheckHpEffect(player, slot);
        store.reduceEffect(state, checkHp);
        if (checkHp.hp === 30) {
          count += 1;
        }
      });
      effect.damage = 30 * count;
    }
    return state;
  }
}
