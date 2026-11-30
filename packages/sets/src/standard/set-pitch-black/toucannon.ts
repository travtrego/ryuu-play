import {
  AttackEffect,
  CardType,
  Effect,
  EndTurnEffect,
  GameError,
  GameMessage,
  PokemonCard,
  PowerEffect,
  PowerType,
  Stage,
  State,
  StateUtils,
  StoreLike,
} from '@ptcg/common';

export class Toucannon extends PokemonCard {
  public stage: Stage = Stage.STAGE_2;

  public evolvesFrom = 'Trumbeak';

  public cardTypes: CardType[] = [CardType.COLORLESS];

  public hp: number = 150;

  public weakness = [{ type: CardType.LIGHTNING }];

  public resistance = [{ type: CardType.FIGHTING, value: -30 }];

  public retreat = [CardType.COLORLESS, CardType.COLORLESS];

  public powers = [
    {
      name: 'Aerial Draw',
      useWhenInPlay: true,
      powerType: PowerType.ABILITY,
      text: 'Once during your turn, you may draw a card.',
    },
  ];

  public attacks = [
    {
      name: 'Feather Rondo',
      cost: [CardType.COLORLESS],
      damage: '60+',
      text: 'This attack does 20 more damage for each Benched Pokémon (both yours and your opponent\'s).',
    },
  ];

  public set: string = 'PBL';

  public name: string = 'Toucannon';

  public fullName: string = 'Toucannon PBL';

  public readonly AERIAL_DRAW_MARKER = 'AERIAL_DRAW_MARKER';

  public reduceEffect(store: StoreLike, state: State, effect: Effect): State {
    if (effect instanceof PowerEffect && effect.power === this.powers[0]) {
      const player = effect.player;
      if (StateUtils.findPokemonSlot(state, this) === undefined || player.deck.cards.length === 0) {
        throw new GameError(GameMessage.CANNOT_USE_POWER);
      }
      // Once per Toucannon: each Toucannon in play has its own Aerial Draw.
      if (player.marker.hasMarker(this.AERIAL_DRAW_MARKER, this)) {
        throw new GameError(GameMessage.POWER_ALREADY_USED);
      }
      player.marker.addMarker(this.AERIAL_DRAW_MARKER, this);
      player.deck.moveTo(player.hand, 1);
      return state;
    }

    if (effect instanceof AttackEffect && effect.attack === this.attacks[0]) {
      const player = effect.player;
      const opponent = StateUtils.getOpponent(state, player);
      const benched = [...player.bench, ...opponent.bench]
        .filter(slot => slot.pokemons.cards.length > 0).length;
      effect.damage += 20 * benched;
    }

    if (effect instanceof EndTurnEffect) {
      effect.player.marker.removeMarker(this.AERIAL_DRAW_MARKER, this);
    }

    return state;
  }
}
