import { brawlModule } from './brawl';
import { dcModule } from './dc';
import { hpModule } from './harry-potter';
import { marvelModule } from './marvel';
import { minecraftModule } from './minecraft';
import { starwarsModule } from './star-wars';
import type { UniverseModule } from './types';

export const UNIVERSE_MODULES: UniverseModule[] = [
  brawlModule,
  marvelModule,
  dcModule,
  hpModule,
  minecraftModule,
  starwarsModule,
];

export type { UniverseModule } from './types';
