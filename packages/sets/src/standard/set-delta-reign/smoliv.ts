import { CardType, PokemonCard, Stage } from '@ptcg/common';

/** Smoliv — Delta Reign 15. */
export class SmolivDLR extends PokemonCard {
  public stage: Stage = Stage.BASIC;

  public cardTypes: CardType[] = [CardType.GRASS];

  public hp: number = 60;

  public weakness = [{ type: CardType.FIRE }];

  public retreat = [CardType.COLORLESS];

  public attacks = [
    { name: 'Spray Fluid', cost: [CardType.GRASS], damage: '20', text: '' },
  ];

  public set: string = 'DLR';

  public name: string = 'Smoliv';

  public fullName: string = 'Smoliv DLR';
}
