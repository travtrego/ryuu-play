import {
  AttackEffect,
  CardTag,
  CardType,
  Effect,
  PlayerType,
  PokemonCard,
  Stage,
  State,
  StoreLike,
} from '@ptcg/common';

/** Beedrill ex — Chaos Rising 3/86. */
export class BeedrillEx extends PokemonCard {
  public tags = [CardTag.POKEMON_EX];

  public stage: Stage = Stage.STAGE_2;

  public evolvesFrom = 'Kakuna';

  public cardTypes: CardType[] = [CardType.GRASS];

  public hp: number = 310;

  public weakness = [{ type: CardType.FIRE }];

  public retreat = [CardType.COLORLESS];

  public attacks = [
    {
      name: 'Rumbling Bees',
      cost: [CardType.GRASS],
      damage: '110×',
      text: 'This attack does 110 damage for each of your Beedrill and Beedrill ex in play.',
    },
  ];

  public set: string = 'CRI';

  public name: string = 'Beedrill ex';

  public fullName: string = 'Beedrill ex CRI';

  public reduceEffect(store: StoreLike, state: State, effect: Effect): State {
    if (effect instanceof AttackEffect && effect.attack === this.attacks[0]) {
      let bees = 0;
      effect.player.forEachPokemon(PlayerType.BOTTOM_PLAYER, slot => {
        const name = slot.getPokemonCard()?.name;
        if (name === 'Beedrill' || name === 'Beedrill ex') {
          bees += 1;
        }
      });
      effect.damage = 110 * bees;
    }
    return state;
  }
}
