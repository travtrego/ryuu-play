import { Card, PokemonCard } from '@ptcg/common';

const ETHAN_PREFIX = 'Ethan\'s ';

/** An "Ethan's Pokémon" is a Pokémon card whose name starts with "Ethan's". */
export function isEthansPokemon(card: Card | undefined): boolean {
  return card instanceof PokemonCard && card.name.startsWith(ETHAN_PREFIX);
}

export const ETHANS_ADVENTURE = 'Ethan\'s Adventure';
