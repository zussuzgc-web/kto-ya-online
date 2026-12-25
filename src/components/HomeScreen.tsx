import { useState, type CSSProperties, type FormEvent } from 'react';
import {
  BookOpen,
  EyeOff,
  Globe,
  LogIn,
  MessageCircleQuestion,
  Plus,
  Smartphone,
  Trophy,
  Users,
  Volume2,
  VolumeX,
  WifiOff,
  X,
} from 'lucide-react';
import { getDeck } from '../data/universes';
import { plural } from '../game/plural';
import type { Universe } from '../game/types';
import type { PlaySound } from '../hooks/useSound';
import { BrawlerCard } from './BrawlerCard';
import { Button } from './Button';
import { Logo } from './Logo';
import { Starburst } from './Starburst';

interface HomeScreenProps {
  universes: Universe[];
  selectedUniverseId: string;
  onSelectUniverse: (universeId: string) => void;
  onCreate: (universeId: string) => void;
  onJoin: (code: string) => void;
  onStartOffline: () => void;
  onOpenRules: () => void;
  soundOn: boolean;
  onToggleSound: () => void;
  play: PlaySound;
  busy: boolean;
  error: string | null;
  notice: string | null;
  onDismissError: () => void;
  onDismissNotice: () => void;
  initialJoinCode?: string;
}

const BRAWL_FEATURED_ORDER = ['shelly', 'colt', 'spike', 'bibi'];
const TAB_LABEL_OVERRIDES: Record<string, string> = {
  'star-wars': 'Star Wars',
  'harry-potter': 'Гарри Поттер',
};

const STEPS = [
  {
    num: '01',
    icon: Plus,
    title: 'Создай комнату или играй в Discord',
    text: 'Для игры по сети выбери вселенную и нажми «Создать комнату» — второй игрок введёт код. Для игры в Discord нажми «Играть без подключения»: каждый открывает игру у себя, без комнаты и кодов.',
  },
  {
    num: '02',
    icon: EyeOff,
    title: 'Загадайте по секрету',
    text: 'В онлайн-комнате оба жмут «Готов» и выбирают персонажа на своём устройстве. В режиме для Discord просто выбери секрет у себя — соперник его не увидит, а ты будешь отвечать про него на вопросы.',
  },
  {
    num: '03',
    icon: MessageCircleQuestion,
    title: 'Спрашивайте и вычёркивайте',
    text: 'Вопросы задавайте друг другу сами — в Discord, голосом или в чате. Вычёркивайте лишних на своей доске вручную. В онлайн-игре, кто вычислил, жмёт «Я угадал!»; в режиме для Discord — говорит ответ в Discord и начинает новый раунд.',
  },
];

export function HomeScreen({
  universes,
  selectedUniverseId,
  onSelectUniverse,
  onCreate,
  onJoin,
  onStartOffline,
  onOpenRules,
  soundOn,
  onToggleSound,
  play,
  busy,
  error,
  notice,
  onDismissError,
  onDismissNotice,
  initialJoinCode = '',
}: HomeScreenProps) {
  const [joinCode, setJoinCode] = useState(initialJoinCode);
  const deck = getDeck(selectedUniverseId);
  const universe = deck.universe;
  const total = deck.characters.length;
  const totalCharacters = universes.reduce((sum, u) => sum + u.characters.length, 0);
  const universeWord = plural(universes.length, ['вселенная', 'вселенные', 'вселенных']);
  const characterWord = plural(totalCharacters, ['персонаж', 'персонажа', 'персонажей']);

  const featured =
    universe.id === 'brawl'
      ? BRAWL_FEATURED_ORDER.map((id) => deck.characterById[id]).filter(Boolean).slice(0, 4)
      : deck.characters.slice(0, 4);

  function handleCreate() {
    if (busy) return;
    play('ask');
    onCreate(universe.id);
  }

  function handleJoin(event: FormEvent) {
    event.preventDefault();
    if (busy || joinCode.length !== 4) return;
    play('ask');
    onJoin(joinCode);
  }

  return (
    <div className="app-shell bg-comic home">
      <header className="site-header container">
        <Logo />
        <div className="site-header__actions">
          <Button
            variant="secondary"
            size="sm"
            icon={<BookOpen size={18} strokeWidth={2.8} />}
            onClick={() => {
              play('click');
              onOpenRules();
            }}
            className="home__rules-btn"
          >
            Как играть
          </Button>
          <button
            type="button"
            className="icon-btn"
            aria-label={soundOn ? 'Выключить звук' : 'Включить звук'}
            aria-pressed={!soundOn}
            onClick={onToggleSound}
          >
            {soundOn ? <Volume2 aria-hidden="true" /> : <VolumeX aria-hidden="true" />}
          </button>
        </div>
      </header>

      <main className="home__main container">
        {notice ? (
          <div className="online-banner online-banner--notice" role="status">
            <span>{notice}</span>
            <button type="button" onClick={onDismissNotice} aria-label="Скрыть уведомление">
              <X size={17} strokeWidth={3} aria-hidden="true" />
            </button>
          </div>
        ) : null}
        {error ? (
          <div className="online-banner online-banner--error" role="alert">
            <span>{error}</span>
            <button type="button" onClick={onDismissError} aria-label="Скрыть сообщение об ошибке">
              <X size={17} strokeWidth={3} aria-hidden="true" />
            </button>
          </div>
        ) : null}

        <section className="hero" aria-labelledby="hero-title">
          <div className="hero__copy">
            <div className="hero__kickers">
              <span className="sticker">
                <Smartphone size={15} strokeWidth={3} aria-hidden="true" />
                2 устройства
              </span>
              <span className="sticker sticker--paper">
                <WifiOff size={15} strokeWidth={3} aria-hidden="true" />
                сеть или Discord
              </span>
            </div>

            <h1 className="hero__title" id="hero-title">
              <span className="hero__title-pre">Угадай,</span>
              <span className="hero__title-main">
                <span className="hero__title-block">Кто я?</span>
              </span>
            </h1>

            <div className="universe-picker" role="group" aria-label="Выбери вселенную">
              <span className="universe-picker__label">Выбери вселенную для новой комнаты</span>
              <div className="universe-picker__tabs">
                {universes.map((u) => {
                  const active = u.id === selectedUniverseId;
                  return (
                    <button
                      key={u.id}
                      type="button"
                      className={`universe-tab ${active ? 'is-active' : ''}`}
                      aria-pressed={active}
                      style={{ '--tab-accent': u.accent } as CSSProperties}
                      onClick={() => {
                        if (active) return;
                        play('select');
                        onSelectUniverse(u.id);
                      }}
                    >
                      <span className="universe-tab__dot" aria-hidden="true" />
                      <span className="universe-tab__name">{TAB_LABEL_OVERRIDES[u.id] ?? u.name}</span>
                      <small>{u.characters.length}</small>
                    </button>
                  );
                })}
              </div>
            </div>

            <p className="hero__lead">{universe.description}</p>

            <div className="hero__actions hero__actions--online">
              <Button
                size="lg"
                icon={<Plus size={21} strokeWidth={3} />}
                onClick={handleCreate}
                disabled={busy}
              >
                {busy ? 'Подключаемся…' : 'Создать комнату'}
              </Button>
              <Button
                size="lg"
                variant="secondary"
                icon={<WifiOff size={20} strokeWidth={2.8} />}
                onClick={() => {
                  play('ask');
                  onStartOffline();
                }}
              >
                Играть без подключения
              </Button>
            </div>

            <p className="offline-note">
              <WifiOff size={16} strokeWidth={2.8} aria-hidden="true" />
              <span>
                <strong>Для игры в Discord:</strong> нажми «Играть без подключения» — каждый открывает игру на своём
                компьютере, без комнаты и кодов. Вопросы задавайте друг другу в Discord, а доски каждый ведёт у себя.
              </span>
            </p>

            <form className="join-form" onSubmit={handleJoin}>
              <label className="join-form__label" htmlFor="join-code">
                Уже есть код комнаты? Введи его здесь
              </label>
              <div className="join-form__row">
                <input
                  id="join-code"
                  className="code-input"
                  value={joinCode}
                  onChange={(event) =>
                    setJoinCode(
                      event.target.value
                        .toUpperCase()
                        .replace(/[^A-Z0-9]/g, '')
                        .slice(0, 4),
                    )
                  }
                  placeholder="КОД"
                  maxLength={4}
                  autoComplete="off"
                  autoCapitalize="characters"
                  spellCheck={false}
                  aria-label="Код комнаты из четырёх символов"
                  disabled={busy}
                />
                <Button
                  type="submit"
                  size="lg"
                  variant="risk"
                  icon={<LogIn size={20} strokeWidth={3} />}
                  disabled={busy || joinCode.length !== 4}
                >
                  Войти в комнату
                </Button>
              </div>
              <p className="join-form__hint">
                Открой игру на втором устройстве, выбери «Войти в комнату» и введи этот же код. Оба устройства должны
                видеть один сервер игры.
              </p>
            </form>

            <ul className="hero__facts" aria-label="Параметры игры">
              <li>
                <Users size={17} strokeWidth={2.8} aria-hidden="true" />2 игрока
              </li>
              <li>
                <Smartphone size={17} strokeWidth={2.8} aria-hidden="true" />2 устройства
              </li>
              <li>
                <Globe size={17} strokeWidth={2.8} aria-hidden="true" />
                {universes.length} {universeWord}
              </li>
              <li>
                <Trophy size={17} strokeWidth={2.8} aria-hidden="true" />
                {totalCharacters} {characterWord}
              </li>
            </ul>
          </div>

          <div className="hero__stage" aria-hidden="true">
            <div className="hero__stage-sun" />
            <div className="hero__collage">
              {featured.map((brawler, idx) => (
                <div
                  className={`hero__card hero__card--${idx + 1}`}
                  key={brawler.id}
                  style={{ '--float-delay': `${idx * 0.45}s` } as CSSProperties}
                >
                  <BrawlerCard
                    brawler={brawler}
                    index={deck.characters.findIndex((c) => c.id === brawler.id) + 1}
                    variant="hero"
                    decorative
                  />
                </div>
              ))}

              <div className="secret-card hero__secret">
                <span className="secret-card__rays" />
                <span className="secret-card__q">?</span>
                <span className="secret-card__label">Секретно</span>
              </div>

              <Starburst className="hero__burst">
                <span className="hero__burst-num">{total}</span>
                <span className="hero__burst-word">{plural(total, universe.unit)}</span>
                <span className="hero__burst-years">{universe.badge}</span>
              </Starburst>

              <span className="hero__tape">{universe.meta}</span>
            </div>
          </div>
        </section>

        <section className="home-steps" aria-label="Три шага до победы">
          {STEPS.map((step) => {
            const Icon = step.icon;
            return (
              <article className="step-card" key={step.num}>
                <span className="step-card__num" aria-hidden="true">
                  {step.num}
                </span>
                <div className="step-card__head">
                  <span className="step-card__icon" aria-hidden="true">
                    <Icon size={22} strokeWidth={2.7} />
                  </span>
                  <h2 className="step-card__title">{step.title}</h2>
                </div>
                <p className="step-card__text">{step.text}</p>
              </article>
            );
          })}
        </section>
      </main>

      <footer className="site-footer container">
        <p>
          Фанатский проект. Персонажи и их изображения принадлежат правообладателям; картинки взяты из открытых
          источников и используются в некоммерческих целях.
        </p>
        <span className="site-footer__tag">
          {universes.length} {universeWord} · {totalCharacters} {characterWord}
        </span>
      </footer>
    </div>
  );
}
