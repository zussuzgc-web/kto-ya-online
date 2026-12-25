import type { ReactNode } from 'react';
import type { Universe } from '../game/types';

export type PortraitMap = Record<string, () => ReactNode>;

export interface UniverseModule {
  universe: Universe;
  portraits: PortraitMap;
}
