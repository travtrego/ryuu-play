import {
  AfterDamageEffect,
  CardType,
  Effect,
  EnergyCard,
  EnergyType,
  GamePhase,
  State,
  StateUtils,
  StoreLike,
} from '@ptcg/common';

export class SpikyEnergy extends EnergyCard {
  public provides: CardType[] = [CardType.COLORLESS];

  public energyType = EnergyType.SPECIAL;

  public set: string = 'JTG';

  public name: string = 'Spiky Energy';

  public fullName: string = 'Spiky Energy JTG';

  public text: string =
    'As long as this card is attached to a Pokémon, it provides C Energy. If the Pokémon this card is attached ' +
    'to is in the Active Spot and is damaged by an attack from your opponent\'s Pokémon (even if it is Knocked ' +
    'Out), put 2 damage counters on the Attacking Pokémon.';

  public reduceEffect(store: StoreLike, state: State, effect: Effect): State {
    if (effect instanceof AfterDamageEffect && effect.target.energies.cards.includes(this)) {
      const attacker = effect.player;
      const owner = StateUtils.findOwner(state, effect.target);
      if (effect.damage <= 0 || attacker === owner || owner.active !== effect.target) {
        return state;
      }
      if (state.phase === GamePhase.ATTACK) {
        effect.source.damage += 20;
      }
    }
    return state;
  }
}
