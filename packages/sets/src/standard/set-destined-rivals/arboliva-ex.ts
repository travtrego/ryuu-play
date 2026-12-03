import {
  AttackEffect,
  CardTag,
  CardType,
  ChoosePokemonPrompt,
  Effect,
  GameMessage,
  PlayerType,
  PokemonCard,
  PokemonSlot,
  PutDamageEffect,
  SlotType,
  Stage,
  State,
  StoreLike,
} from '@ptcg/common';

/** Arboliva ex — Destined Rivals 23. */
export class ArbolivaEx extends PokemonCard {
  public stage: Stage = Stage.STAGE_2;

  public evolvesFrom: string = 'Dolliv';

  public tags = [CardTag.POKEMON_EX];

  public cardTypes: CardType[] = [CardType.GRASS];

  public hp: number = 310;

  public weakness = [{ type: CardType.FIRE }];

  public retreat = [CardType.COLORLESS, CardType.COLORLESS];

  public attacks = [
    {
      name: 'Oil Salvo',
      cost: [CardType.GRASS],
      damage: '',
      text: 'Choose 1 of your opponent\'s Pokémon 6 times. (You can choose the same Pokémon more than once.) ' +
        'For each time you chose a Pokémon, do 20 damage to it. This damage isn\'t affected by Weakness or ' +
        'Resistance.',
    },
    {
      name: 'Aroma Shot',
      cost: [CardType.COLORLESS, CardType.COLORLESS, CardType.COLORLESS],
      damage: '160',
      text: 'This Pokémon recovers from all Special Conditions.',
    },
  ];

  public set: string = 'DRI';

  public name: string = 'Arboliva ex';

  public fullName: string = 'Arboliva ex DRI';

  public static readonly OIL_SALVO_CHOICES = 6;

  public reduceEffect(store: StoreLike, state: State, effect: Effect): State {
    if (effect instanceof AttackEffect && effect.attack === this.attacks[0]) {
      const player = effect.player;
      const chosen = new Map<PokemonSlot, number>();

      // Each choice is its own prompt, so the same Pokémon can be chosen
      // again. The damage for one Pokémon is done at once (20 per choice),
      // after all 6 choices, and skips Weakness and Resistance
      // (PutDamageEffect is the step after them).
      const choose = (left: number): State => {
        if (left === 0) {
          chosen.forEach((times, target) => {
            const damage = new PutDamageEffect(effect, 20 * times);
            damage.target = target;
            store.reduceEffect(state, damage);
          });
          return state;
        }
        return store.prompt(state, new ChoosePokemonPrompt(
          player.id,
          GameMessage.CHOOSE_POKEMON_TO_DAMAGE,
          PlayerType.TOP_PLAYER,
          [SlotType.ACTIVE, SlotType.BENCH],
          { min: 1, max: 1, allowCancel: false }
        ), selected => {
          const target = (selected || [])[0];
          if (target) {
            chosen.set(target, (chosen.get(target) || 0) + 1);
          }
          choose(left - 1);
        });
      };
      return choose(ArbolivaEx.OIL_SALVO_CHOICES);
    }

    if (effect instanceof AttackEffect && effect.attack === this.attacks[1]) {
      // "This Pokémon" is the attacker.
      const active = effect.player.active;
      active.specialConditions.slice().forEach(condition => active.removeSpecialCondition(condition));
      return state;
    }

    return state;
  }
}
