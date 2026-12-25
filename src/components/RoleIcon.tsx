import {
  Bomb,
  Bot,
  Crosshair,
  Crown,
  Cpu,
  Ghost,
  HeartPulse,
  PawPrint,
  Radar,
  Rocket,
  Shield,
  Skull,
  Sparkles,
  Star,
  Sword,
  Swords,
  Zap,
} from 'lucide-react';
import type { Brawler, CharacterIcon, Role } from '../game/types';

const ROLE_ICONS = {
  damage: Swords,
  tank: Shield,
  support: HeartPulse,
  controller: Radar,
  marksman: Crosshair,
  assassin: Sword,
  artillery: Bomb,
} as const;

const CHARACTER_ICONS: Record<CharacterIcon, typeof Shield> = {
  hero: Shield,
  villain: Skull,
  robot: Bot,
  creature: PawPrint,
  warrior: Swords,
  mage: Sparkles,
  royal: Crown,
  speedster: Zap,
  cosmic: Rocket,
  supernatural: Ghost,
  chosen: Star,
  scout: Crosshair,
  tech: Cpu,
};

interface RoleIconProps {
  role: Role;
  size?: number;
  className?: string;
}

export function RoleIcon({ role, size = 14, className }: RoleIconProps) {
  const Icon = ROLE_ICONS[role];
  return <Icon size={size} strokeWidth={2.8} className={className} aria-hidden="true" />;
}

interface CharacterBadgeIconProps {
  character: Brawler;
  size?: number;
  className?: string;
}

/** Иконка класса для бойцов Brawl Stars или типовая иконка для других вселенных. */
export function CharacterBadgeIcon({ character, size = 14, className }: CharacterBadgeIconProps) {
  if (character.traits) {
    return <RoleIcon role={character.traits.role} size={size} className={className} />;
  }
  const Icon = CHARACTER_ICONS[character.icon ?? 'chosen'];
  return <Icon size={size} strokeWidth={2.8} className={className} aria-hidden="true" />;
}
