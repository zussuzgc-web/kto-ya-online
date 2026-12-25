import { useState } from 'react';
import { BrawlerPortrait } from '../art/Portrait';
import type { Brawler } from '../game/types';

interface CharacterVisualProps {
  character: Brawler;
  className?: string;
}

function resolveAssetUrl(path: string): string {
  if (/^(https?:|data:|blob:)/.test(path)) return path;
  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  return `${normalizedBase}${path.replace(/^\//, '')}`;
}

/**
 * Показывает изображение персонажа из интернета (локальная копия).
 * Если картинки нет или она не загрузилась — красиво откатывается на оригинальный SVG-портрет.
 */
export function CharacterVisual({ character, className = '' }: CharacterVisualProps) {
  const [failed, setFailed] = useState(false);

  if (character.image && !failed) {
    const fit =
      character.imageFit ?? (/\.(jpe?g)(\?|$)/i.test(character.image) ? 'cover' : 'contain');
    return (
      <img
        className={`character-visual character-visual--${fit} ${className}`.trim()}
        src={resolveAssetUrl(character.image)}
        alt=""
        loading="eager"
        decoding="async"
        draggable={false}
        onError={() => setFailed(true)}
      />
    );
  }

  return <BrawlerPortrait id={character.id} className={className} />;
}
