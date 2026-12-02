import {
  CardType,
  Effect,
  GamePhase,
  PokemonCard,
  PowerEffect,
  PowerType,
  PutDamageEffect,
  Stage,
  State,
  StateUtils,
  StoreLike,
} from '@ptcg/common';

/** Kakuna — Chaos Rising 2/86. */
export class KakunaCRI extends PokemonCard {
  public stage: Stage = Stage.STAGE_1;

  public evolvesFrom = 'Weedle';

  public cardTypes: CardType[] = [CardType.GRASS];

  public hp: number = 80;

  public weakness = [{ type: CardType.FIRE }];

  public retreat = [CardType.COLORLESS, CardType.COLORLESS, CardType.COLORLESS];

  public powers = [
    {
      name: 'Exoskeleton',
      powerType: PowerType.ABILITY,
      text: 'This Pokémon takes 20 less damage from attacks (after applying Weakness and Resistance).',
    },
  ];

  public attacks = [
    { name: 'Hang Down', cost: [CardType.GRASS], damage: '20', text: '' },
  ];

  public set: string = 'CRI';

  public name: string = 'Kakuna';

  public fullName: string = 'Kakuna CRI';

  public reduceEffect(store: StoreLike, state: State, effect: Effect): State {
    // PutDamageEffect is the damage after Weakness and Resistance.
    if (effect instanceof PutDamageEffect && effect.target.getPokemonCard() === this
      && state.phase === GamePhase.ATTACK) {
      const owner = StateUtils.findOwner(state, effect.target);
      // An Ability lock turns Exoskeleton off.
      try {
        store.reduceEffect(state, new PowerEffect(owner, this.powers[0], this));
      } catch {
        return state;
      }
      effect.damage = Math.max(0, effect.damage - 20);
    }
    return state;
  }
}
