import { animeModule } from './anime';
import { brawlModule } from './brawl';
import { clashRoyaleModule } from './clash-royale';
import { dcModule } from './dc';
import { gamesModule } from './games';
import { gravityFallsModule } from './gravity-falls';
import { hpModule } from './harry-potter';
import { marvelModule } from './marvel';
import { minecraftModule } from './minecraft';
import { minecraftersModule } from './minecrafters';
import { starPrincessModule } from './star-princess';
import { starwarsModule } from './star-wars';
import { youtubersModule } from './youtubers';
import type { UniverseModule } from './types';

export const UNIVERSE_MODULES: UniverseModule[] = [
  brawlModule,
  marvelModule,
  dcModule,
  hpModule,
  minecraftModule,
  starwarsModule,
  gravityFallsModule,
  starPrincessModule,
  gamesModule,
  minecraftersModule,
  youtubersModule,
  animeModule,
  clashRoyaleModule,
];

export type { UniverseModule } from './types';
