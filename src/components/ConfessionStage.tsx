import { useState } from 'react';
import { motion } from 'motion/react';

interface ConfessionStageProps {
  sender: string;
  recipient: string;
  onAccept: () => void;
  onReplay: () => void;
}

const NO_LABELS = [
  "Ishonching komilmi?",
  "Yana bir o'ylab ko'r...",
  'Xafa qilma :(',
  'Baribir Ha bosasan ❤️',
];

const DODGE_OFFSETS = [
  { x: 64, y: -44 },
  { x: 42, y: 48 },
  { x: -12, y: 58 },
  { x: 74, y: 8 },
  { x: 18, y: -56 },
];

export function ConfessionStage({
  sender,
  recipient,
  onAccept,
  onReplay,
}: ConfessionStageProps) {
  const [noCount, setNoCount] = useState(0);
  const [accepted, setAccepted] = useState(false);

  const handleDodge = () => {
    setNoCount((prev) => prev + 1);
  };

  const handleAccept = () => {
    setAccepted(true);
    onAccept();
  };

  const dodgeOffset =
    noCount > 0
      ? DODGE_OFFSETS[(noCount - 1) % DODGE_OFFSETS.length]
      : { x: 0, y: 0 };
  const noScale = Math.max(0.76, 1 - noCount * 0.05);
  const yesScale = Math.min(1.2, 1 + noCount * 0.05);
  const noLabel =
    noCount === 0
      ? "Yo'q"
      : NO_LABELS[Math.min(noCount - 1, NO_LABELS.length - 1)];

  if (accepted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="flex flex-col items-center text-center py-4 w-full max-w-[380px]"
      >
        <div className="w-16 h-16 rounded-full bg-[#e63956]/20 border border-[#e63956]/40 flex items-center justify-center mb-4 shadow-[0_0_35px_rgba(230,57,86,0.45)] animate-bounce">
          <span className="text-3xl" aria-hidden="true">
            ❤️
          </span>
        </div>
        <h2 className="font-serif-elegant text-4xl sm:text-5xl font-bold gold-gradient-text mb-3 text-balance">
          Men ham seni sevaman ❤️
        </h2>
        <p className="font-serif-elegant italic text-xl text-[#fdf8f2]/90 max-w-[290px] leading-relaxed mb-5">
          Endi hamma narsa yanada go&apos;zal bo&apos;ladi...
        </p>
        <div className="px-5 py-2.5 rounded-full bg-[#e5a95c]/15 border border-[#e5a95c]/40 text-[#f7d49e] font-serif-elegant text-lg tracking-wide">
          {sender} ♾️ {recipient}
        </div>

        <button
          type="button"
          onClick={onReplay}
          className="mt-8 min-h-[44px] px-4 text-xs text-white/55 hover:text-[#e5a95c] underline underline-offset-4 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e5a95c] rounded-lg"
        >
          Qaytadan ko‘rish
        </button>
      </motion.div>
    );
  }

  return (
    <div className="flex flex-col items-center text-center w-full max-w-[380px]">
      <p className="text-[11px] uppercase tracking-[0.25em] text-[#e5a95c] font-semibold mb-2">
        KECHIRGANING UCHUN RAHMAT
      </p>
      <h2 className="font-serif-elegant text-4xl sm:text-5xl font-bold gold-gradient-text tracking-tight leading-tight mb-3 text-balance">
        Meni sevasanmi?
      </h2>
      <p className="font-serif-elegant italic text-base sm:text-lg text-[#fdf8f2]/80 mb-8">
        Xayollarimdan isming bir zum ham ketmaydi...
      </p>

      <div className="relative flex items-center justify-center gap-4 w-full min-h-[140px]">
        <button
          type="button"
          onClick={handleAccept}
          style={{ transform: `scale(${yesScale})` }}
          className="min-h-[48px] rounded-full px-8 py-3 text-base font-semibold text-[#1c070e] bg-gradient-to-br from-[#e5a95c] to-[#c98638] shadow-[0_8px_24px_rgba(229,169,92,0.32)] transition-all duration-200 hover:shadow-[0_12px_28px_rgba(229,169,92,0.48)] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f7d49e] z-20 cursor-pointer whitespace-nowrap"
        >
          Ha ❤️
        </button>

        <button
          type="button"
          onMouseEnter={handleDodge}
          onClick={(e) => {
            e.preventDefault();
            handleDodge();
          }}
          onTouchStart={(e) => {
            e.preventDefault();
            handleDodge();
          }}
          style={{
            transform: `translate(${dodgeOffset.x}px, ${dodgeOffset.y}px) scale(${noScale})`,
          }}
          className="min-h-[44px] px-6 py-3 rounded-full bg-white/10 border border-white/15 text-white/80 text-sm font-medium hover:bg-white/15 transition-all duration-250 ease-out z-10 cursor-pointer whitespace-nowrap"
        >
          {noLabel}
        </button>
      </div>
    </div>
  );
}
