import {
  CardType,
  DealDamageEffect,
  Effect,
  PlayerType,
  PokemonCard,
  PowerEffect,
  PowerType,
  Stage,
  State,
  StoreLike,
} from '@ptcg/common';

export class VictiniSSP extends PokemonCard {
  public stage: Stage = Stage.BASIC;

  public cardTypes: CardType[] = [CardType.FIRE];

  public hp: number = 70;

  public weakness = [{ type: CardType.WATER }];

  public retreat = [CardType.COLORLESS];

  public powers = [
    {
      name: 'Victory Cheer',
      powerType: PowerType.ABILITY,
      text: 'Attacks used by your Evolution R Pokémon do 10 more damage to your opponent\'s Active Pokémon ' +
        '(before applying Weakness and Resistance).',
    },
  ];

  public attacks = [
    { name: 'Flare', cost: [CardType.FIRE, CardType.COLORLESS], damage: '30', text: '' },
  ];

  public set: string = 'SSP';

  public name: string = 'Victini';

  public fullName: string = 'Victini SSP';

  public reduceEffect(store: StoreLike, state: State, effect: Effect): State {
    if (effect instanceof DealDamageEffect) {
      const player = effect.player;
      const attacker = effect.source.getPokemonCard();
      if (effect.target !== effect.opponent.active || effect.damage <= 0 || attacker === undefined
        || attacker.stage === Stage.BASIC || !attacker.cardTypes.includes(CardType.FIRE)) {
        return state;
      }
      // Only while this Victini is in play on the attacker's side. Each
      // Victini in play adds its own 10.
      let inPlay = false;
      player.forEachPokemon(PlayerType.BOTTOM_PLAYER, (slot, card) => {
        if (card === this) {
          inPlay = true;
        }
      });
      if (!inPlay) {
        return state;
      }
      try {
        store.reduceEffect(state, new PowerEffect(player, this.powers[0], this));
      } catch {
        return state;
      }
      effect.damage += 10;
      return state;
    }

    if (effect instanceof PowerEffect && effect.power === this.powers[0]) {
      // A passive Ability: only checked (see above), never used.
      return state;
    }

    return state;
  }
}
