import { useState } from 'react';
import { motion } from 'motion/react';

interface EnvelopeStageProps {
  letter: string;
  sender: string;
  onForgive: () => void;
}

export function EnvelopeStage({
  letter,
  sender,
  onForgive,
}: EnvelopeStageProps) {
  const [phase, setPhase] = useState<'closed' | 'opening' | 'revealed'>('closed');

  const handleOpenEnvelope = () => {
    if (phase !== 'closed') return;
    setPhase('opening');
    window.setTimeout(() => {
      setPhase('revealed');
    }, 700);
  };

  return (
    <div className="flex flex-col items-center text-center w-full max-w-[380px]">
      {phase !== 'revealed' ? (
        <>
          <p
            className={`text-[11px] uppercase tracking-[0.25em] text-[#e5a95c] font-semibold mb-4 ${
              phase === 'closed' ? 'animate-pulse' : ''
            }`}
          >
            {phase === 'closed'
              ? 'KONVERTNI OCHISH UCHUN BOS'
              : 'MAKTUB OCHILMOQDA...'}
          </p>

          <button
            type="button"
            onClick={handleOpenEnvelope}
            aria-label="Konvertni ochish"
            className="relative w-full max-w-[310px] aspect-[310/205] mx-auto my-3 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e5a95c] rounded-[10px]"
            style={{ perspective: '1000px' }}
          >
            <div className="relative w-full h-full rounded-[10px] bg-gradient-to-br from-[#f9f1e6] to-[#eadbc8] shadow-[0_20px_50px_rgba(0,0,0,0.7),inset_0_0_20px_rgba(180,140,100,0.15)] overflow-hidden">
              {/* Top Flap */}
              <div
                className="absolute inset-x-0 top-0 h-[58%] origin-top transition-all duration-700 ease-in-out"
                style={{
                  transform:
                    phase === 'opening' ? 'rotateX(180deg)' : 'rotateX(0deg)',
                  zIndex: phase === 'opening' ? 1 : 4,
                  filter: 'drop-shadow(0 4px 6px rgba(0,0,0,0.18))',
                }}
              >
                <svg
                  viewBox="0 0 310 118"
                  preserveAspectRatio="none"
                  className="w-full h-full"
                >
                  <polygon points="0,0 310,0 155,118" fill="#dfd0bc" />
                </svg>
              </div>

              {/* Pocket side and bottom folds */}
              <svg
                viewBox="0 0 310 205"
                preserveAspectRatio="none"
                className="absolute inset-0 w-full h-full z-[3] pointer-events-none"
              >
                <polygon points="0,0 0,205 155,105" fill="#f2e5d5" />
                <polygon points="310,0 310,205 155,105" fill="#efe0ce" />
                <polygon points="0,205 310,205 155,100" fill="#e6d3bc" />
              </svg>

              <span className="font-handwriting text-xl text-[#5a3b32] absolute bottom-4 left-6 z-10 opacity-85">
                Sen uchun...
              </span>
            </div>

            {/* Wax Seal */}
            <div
              className={`absolute top-[41%] left-1/2 -translate-x-1/2 w-[58px] h-[58px] rounded-full z-[5] flex items-center justify-center border-2 border-pink-200/25 transition-all duration-400 ${
                phase === 'opening'
                  ? 'opacity-0 scale-125 pointer-events-none'
                  : 'hover:scale-105 hover:shadow-[0_0_24px_rgba(230,57,86,0.65)]'
              }`}
              style={{
                background:
                  'radial-gradient(circle at 35% 30%, #e63956 0%, #9e112b 65%, #69081a 100%)',
                boxShadow:
                  '0 6px 18px rgba(0,0,0,0.45), inset 0 2px 4px rgba(255,255,255,0.35), inset 0 -3px 6px rgba(50,0,10,0.6)',
              }}
            >
              <span className="font-serif-elegant text-2xl font-bold text-[#ffd6dc] drop-shadow">
                !
              </span>
            </div>
          </button>
        </>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="w-full flex flex-col items-center"
        >
          <div className="w-full max-w-[360px] rounded-xl p-6 bg-gradient-to-b from-[#fffdf9] to-[#f7efe4] text-[#2c181d] shadow-[0_24px_60px_rgba(0,0,0,0.75)] border border-[#e5a95c]/35 text-left mb-6">
            <div className="flex justify-between items-center border-b border-[#e5a95c]/25 pb-2 mb-3">
              <span className="text-[10px] uppercase tracking-[0.2em] text-[#9b6b43] font-semibold">
                Shaxsiy maktub
              </span>
              <span className="text-xs text-[#c92a42]" aria-hidden="true">
                ♥
              </span>
            </div>

            <div className="font-handwriting text-[22px] sm:text-[24px] leading-[1.35] text-[#261419] whitespace-pre-line">
              {letter}
            </div>

            <p className="font-handwriting text-2xl font-bold text-[#8c2336] text-right mt-4">
              — {sender}
            </p>
          </div>

          <button
            type="button"
            onClick={onForgive}
            className="min-h-[46px] rounded-full px-8 py-3 font-semibold text-[#1c070e] bg-gradient-to-br from-[#e5a95c] to-[#c98638] shadow-[0_8px_24px_rgba(229,169,92,0.32)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(229,169,92,0.48)] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f7d49e] cursor-pointer whitespace-nowrap"
          >
            Kechiraman ❤️
          </button>
        </motion.div>
      )}
    </div>
  );
}
