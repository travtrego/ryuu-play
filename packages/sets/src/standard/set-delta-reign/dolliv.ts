import { CardType, PokemonCard, Stage } from '@ptcg/common';

/** Dolliv — Delta Reign 16. */
export class DollivDLR extends PokemonCard {
  public stage: Stage = Stage.STAGE_1;

  public evolvesFrom: string = 'Smoliv';

  public cardTypes: CardType[] = [CardType.GRASS];

  public hp: number = 90;

  public weakness = [{ type: CardType.FIRE }];

  public retreat = [CardType.COLORLESS];

  public attacks = [
    { name: 'Leaf Step', cost: [CardType.GRASS], damage: '40', text: '' },
  ];

  public set: string = 'DLR';

  public name: string = 'Dolliv';

  public fullName: string = 'Dolliv DLR';
}
