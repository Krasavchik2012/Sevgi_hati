/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Pencil } from 'lucide-react';
import { AmbientEffects, type BurstItem } from './components/AmbientEffects';
import { ConfessionStage } from './components/ConfessionStage';
import { CustomizeModal } from './components/CustomizeModal';
import { EnvelopeStage } from './components/EnvelopeStage';
import { MemoryStage } from './components/MemoryStage';
import { PinStage } from './components/PinStage';
import {
  DEFAULT_CONFIG,
  loadInitialConfig,
  STORAGE_KEY,
  type LetterConfig,
} from './types';

type StageNumber = 1 | 2 | 3 | 4;

export default function App() {
  const [config, setConfig] = useState<LetterConfig>(() => loadInitialConfig());
  const [stage, setStage] = useState<StageNumber>(1);
  const [sessionKey, setSessionKey] = useState(0);
  const [modalOpen, setModalOpen] = useState(false);
  const [bursts, setBursts] = useState<BurstItem[]>([]);
  const burstIdRef = useRef(0);

  const spawnBurst = useCallback(
    (type: 'roses' | 'celebration', count: number) => {
      const variants: BurstItem['variant'][] =
        type === 'celebration'
          ? ['heart-crimson', 'petal-rose', 'heart-pink', 'star-gold']
          : ['heart-crimson', 'petal-rose', 'heart-pink'];

      const items: BurstItem[] = Array.from({ length: count }, (_, idx) => {
        burstIdRef.current += 1;
        return {
          id: burstIdRef.current,
          left: (idx * 7 + Math.random() * 14) % 95,
          duration: 2.4 + Math.random() * 2.2,
          delay: (idx % 10) * 0.09,
          variant: variants[idx % variants.length],
        };
      });

      setBursts((prev) => [...prev, ...items]);
      window.setTimeout(() => {
        const ids = new Set(items.map((i) => i.id));
        setBursts((prev) => prev.filter((item) => !ids.has(item.id)));
      }, 5500);
    },
    [],
  );

  const handleUnlock = useCallback(() => {
    spawnBurst('roses', 40);
    window.setTimeout(() => {
      setStage(2);
    }, 950);
  }, [spawnBurst]);

  const handleAccept = useCallback(() => {
    spawnBurst('celebration', 60);
  }, [spawnBurst]);

  const handleReplay = useCallback(() => {
    setSessionKey((prev) => prev + 1);
    setStage(1);
  }, []);

  const handleSaveConfig = useCallback((nextConfig: LetterConfig) => {
    setConfig(nextConfig);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(nextConfig));
    } catch {
      // Ignore storage quota errors
    }
    setSessionKey((prev) => prev + 1);
  }, []);

  const handleResetConfig = useCallback(() => {
    const fresh = { ...DEFAULT_CONFIG };
    setConfig(fresh);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
    if (window.location.hash.startsWith('#m=')) {
      window.history.replaceState(null, '', window.location.pathname);
    }
    setSessionKey((prev) => prev + 1);
  }, []);

  return (
    <div className="relative min-h-[100dvh] w-full flex flex-col items-center justify-between px-4 py-6 overflow-x-hidden">
      <AmbientEffects bursts={bursts} />

      {/* Top 4-Step Progress Bar */}
      <header className="relative z-30 flex justify-center items-center gap-2.5 pt-1">
        {([1, 2, 3, 4] as const).map((step) => {
          const isCurrent = step === stage;
          const isPast = step < stage;
          return (
            <div
              key={step}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                isCurrent
                  ? 'w-7 bg-[#e5a95c] shadow-[0_0_8px_rgba(229,169,92,0.6)]'
                  : isPast
                    ? 'w-4 bg-[#e5a95c]/60'
                    : 'w-4 bg-white/20'
              }`}
            />
          );
        })}
      </header>

      {/* Main Interactive Stage */}
      <main className="relative z-10 w-full flex-1 flex items-center justify-center py-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={`${stage}-${sessionKey}`}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="w-full flex justify-center"
          >
            {stage === 1 && (
              <PinStage
                recipient={config.recipient}
                expectedPin={config.pin}
                showHint={config.showHint}
                modalOpen={modalOpen}
                onUnlock={handleUnlock}
              />
            )}
            {stage === 2 && (
              <MemoryStage
                memoryQuote={config.memoryQuote}
                customPhoto={config.customPhoto}
                onNext={() => setStage(3)}
              />
            )}
            {stage === 3 && (
              <EnvelopeStage
                letter={config.letter}
                sender={config.sender}
                onForgive={() => setStage(4)}
              />
            )}
            {stage === 4 && (
              <ConfessionStage
                sender={config.sender}
                recipient={config.recipient}
                onAccept={handleAccept}
                onReplay={handleReplay}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Quiet Footer */}
      <footer className="relative z-20 pb-1">
        <span className="text-[11px] uppercase tracking-[0.22em] text-white/35">
          Onlayn taklifnoma
        </span>
      </footer>

      {/* Discreet Customize Button */}
      <button
        type="button"
        onClick={() => setModalOpen(true)}
        title="Maktubni tahrirlash"
        aria-label="Maktubni tahrirlash"
        className="fixed bottom-4 right-4 z-40 w-11 h-11 rounded-full bg-white/5 hover:bg-white/15 border border-white/15 flex items-center justify-center text-white/50 hover:text-[#e5a95c] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e5a95c] cursor-pointer"
      >
        <Pencil className="w-4 h-4" />
      </button>

      <CustomizeModal
        open={modalOpen}
        config={config}
        onClose={() => setModalOpen(false)}
        onSave={handleSaveConfig}
        onReset={handleResetConfig}
      />
    </div>
  );
}
