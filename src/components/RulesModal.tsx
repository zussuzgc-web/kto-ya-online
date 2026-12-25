import { BookOpen, CircleHelp, EyeOff, MessageCircleQuestion, Plus, Trophy, WifiOff } from 'lucide-react';
import { Modal } from './Modal';
import { Button } from './Button';

interface RulesModalProps {
  open: boolean;
  onClose: () => void;
}

const STEPS = [
  {
    icon: Plus,
    title: 'Создай комнату на первом устройстве',
    text: 'Выбери вселенную и нажми «Создать комнату». На экране появится код из четырёх символов — он одинаковый для обоих игроков.',
  },
  {
    icon: EyeOff,
    title: 'Подключи второе устройство',
    text: 'Открой игру на втором устройстве по тому же адресу, введи код комнаты в поле «Войти в комнату» и нажми «Готов». Создатель комнаты тоже жмёт «Готов» — после этого откроется выбор секретов.',
  },
  {
    icon: MessageCircleQuestion,
    title: 'Загадайте по секрету и играйте',
    text: 'Каждый на своём устройстве выбирает персонажа — соперник его не видит. Дальше вы сами задаёте друг другу вопросы «да/нет» голосом или в чате и сами вычёркиваете на своей доске тех, кто не подходит.',
  },
  {
    icon: Trophy,
    title: 'Кто вычислил — жмёт «Я угадал!»',
    text: 'Когда уверен, что знаешь персонажа соперника, нажми «Я угадал!» и подтверди. Раунд завершится, оба секрета откроются, а очко за раунд достанется тебе. Дальше — «Реванш» с новыми секретами.',
  },
];

export function RulesModal({ open, onClose }: RulesModalProps) {
  return (
    <Modal open={open} onClose={onClose} labelledBy="rules-title" className="modal-panel--wide rules-modal">
      <div className="modal-head">
        <span className="kicker kicker--sun">
          <BookOpen size={14} strokeWidth={3} aria-hidden="true" />
          Правила · 2 игрока · 2 устройства
        </span>
        <h2 className="modal-title" id="rules-title">
          Как играть по сети
        </h2>
        <p className="modal-sub">
          Одно устройство — один игрок. Приложение синхронизирует комнату, вселенную, готовность и финал, а вопросы и
          вычёркивание кандидатов остаются полностью в ваших руках.
        </p>
      </div>

      <ol className="rules-steps">
        {STEPS.map((step, index) => {
          const Icon = step.icon;
          return (
            <li className="rules-step" key={step.title}>
              <div className="rules-step__num" aria-hidden="true">
                {String(index + 1).padStart(2, '0')}
              </div>
              <div className="rules-step__body">
                <h3 className="rules-step__title">
                  <Icon size={19} strokeWidth={2.8} aria-hidden="true" />
                  {step.title}
                </h3>
                <p>{step.text}</p>
              </div>
            </li>
          );
        })}
      </ol>

      <div className="rules-note">
        <CircleHelp size={20} strokeWidth={2.8} aria-hidden="true" />
        <div>
          <strong>Что важно знать.</strong> Вопросы не нужно выбирать в приложении: спрашивайте так, как удобно — вслух
          по телефону, в голосовом чате или переписке. На доске вы отмечаете кандидатов сами, а свой прогресс сохраняется
          на вашем устройстве. Если соперник отключился, комната ждёт его возвращения. В игре тринадцать вселенных:
          Brawl Stars, Marvel, DC, Гарри Поттер, Minecraft, Звёздные войны, Гравити Фолз, Звёздная принцесса, Персонажи
          игр, Популярные майнкрафтеры, Русские ютуберы, Герои аниме и Клеш Рояль.
        </div>
      </div>

      <div className="rules-note rules-note--offline">
        <WifiOff size={20} strokeWidth={2.8} aria-hidden="true" />
        <div>
          <strong>Режим для Discord — без подключения.</strong> Если вы общаетесь в Discord на разных компьютерах и не
          хотите создавать комнату, нажмите на главной «Играть без подключения». Каждый игрок открывает игру у себя,
          выбирает вселенную, тайно загадывает персонажа и вычёркивает кандидатов на своей доске. Приложение при этом
          никуда не подключается: вопросы, ответы и общение — в Discord. Когда угадаешь, скажи ответ и нажми «Новый
          раунд».
        </div>
      </div>

      <div className="rules-footer">
        <p className="disclaimer">
          Фанатский проект. Персонажи и изображения принадлежат правообладателям; картинки взяты из открытых источников.
        </p>
        <Button variant="primary" onClick={onClose} icon={<CheckIcon />}>
          Понятно, играем
        </Button>
      </div>
    </Modal>
  );
}

function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true">
      <path d="M5 12.5l4.5 4.5L19 7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
