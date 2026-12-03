import { CardType, PokemonCard, Stage } from '@ptcg/common';

/** Chikorita — Mega Evolution 8 (not the same card as Chikorita ASC 8). */
export class ChikoritaMEG extends PokemonCard {
  public stage: Stage = Stage.BASIC;

  public cardTypes: CardType[] = [CardType.GRASS];

  public hp: number = 70;

  public weakness = [{ type: CardType.FIRE }];

  public retreat = [CardType.COLORLESS];

  public attacks = [
    { name: 'Razor Leaf', cost: [CardType.GRASS], damage: '20', text: '' },
  ];

  public set: string = 'MEG';

  public name: string = 'Chikorita';

  public fullName: string = 'Chikorita MEG';
}
