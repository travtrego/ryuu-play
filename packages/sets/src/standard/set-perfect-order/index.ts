import { Card } from '@ptcg/common';
import { RockyFightingEnergy } from './rocky-fighting-energy';
import { TelepathicPsychicEnergy } from './telepathic-psychic-energy';
import { CrushingHammerPOR } from './crushing-hammer';
import { Judge } from './judge';
import { MeowthEx } from './meowth-ex';
import { PokePad } from './poke-pad';
import { RosasEncouragement } from './rosas-encouragement';
import { MegaSkarmoryEx } from './mega-skarmory-ex';
import { Drapion } from './drapion';
import { GrowingGrassEnergy } from './growing-grass-energy';
import { StaryuPOR } from './staryu';
import { MegaStarmieEx } from './mega-starmie-ex';
import { PokemonCatcherPOR } from './pokemon-catcher';

export const setPerfectOrder: Card[] = [
  new TelepathicPsychicEnergy(),
  new CrushingHammerPOR(),
  new Judge(),
  new MeowthEx(),
  new PokePad(),
  new RosasEncouragement(),
  new MegaSkarmoryEx(),
  new Drapion(),
  new GrowingGrassEnergy(),
  new RockyFightingEnergy(),
  new StaryuPOR(),
  new MegaStarmieEx(),
  new PokemonCatcherPOR(),
];
