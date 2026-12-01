import { PokemonCatcher } from '../set-black-and-white/pokemon-catcher';

// Perfect Order 82/88 has the same effect as Pokemon Catcher (Emerging Powers):
// flip a coin, if heads switch in 1 of the opponent's Benched Pokémon to the
// Active Spot. Reuse the tested effect and register the printing used today.
export class PokemonCatcherPOR extends PokemonCatcher {
  public set: string = 'POR';

  public name: string = 'Pokémon Catcher';

  public fullName: string = 'Pokémon Catcher POR';

  public text: string =
    'Flip a coin. If heads, switch in 1 of your opponent\'s Benched Pokémon to the Active Spot.';
}
