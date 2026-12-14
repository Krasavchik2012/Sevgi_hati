import { useCallback, useEffect, useState } from 'react';
import { Delete } from 'lucide-react';

interface PinStageProps {
  recipient: string;
  expectedPin: string;
  showHint: boolean;
  modalOpen: boolean;
  onUnlock: () => void;
}

export function PinStage({
  recipient,
  expectedPin,
  showHint,
  modalOpen,
  onUnlock,
}: PinStageProps) {
  const [enteredPin, setEnteredPin] = useState('');
  const [status, setStatus] = useState<'idle' | 'error' | 'success'>('idle');

  const handleDigit = useCallback(
    (digit: string) => {
      if (status !== 'idle' || enteredPin.length >= 4) return;
      const next = enteredPin + digit;
      setEnteredPin(next);

      if (next.length === 4) {
        if (next === expectedPin) {
          setStatus('success');
          onUnlock();
        } else {
          setStatus('error');
          window.setTimeout(() => {
            setEnteredPin('');
            setStatus('idle');
          }, 650);
        }
      }
    },
    [enteredPin, expectedPin, onUnlock, status],
  );

  const handleClear = useCallback(() => {
    if (status !== 'idle') return;
    setEnteredPin('');
  }, [status]);

  const handleBackspace = useCallback(() => {
    if (status !== 'idle') return;
    setEnteredPin((prev) => prev.slice(0, -1));
  }, [status]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (modalOpen || status !== 'idle') return;
      if (/^[0-9]$/.test(event.key)) {
        handleDigit(event.key);
      } else if (event.key === 'Backspace') {
        handleBackspace();
      } else if (event.key === 'Escape') {
        handleClear();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleBackspace, handleClear, handleDigit, modalOpen, status]);

  const digits = ['1', '2', '3', '4', '5', '6', '7', '8', '9'];

  return (
    <div className="flex flex-col items-center text-center w-full max-w-[380px]">
      <div className="w-12 h-12 rounded-2xl bg-[#e5a95c]/15 border border-[#e5a95c]/30 flex items-center justify-center mb-4 shadow-[0_0_25px_rgba(229,169,92,0.22)]">
        <svg
          className="w-6 h-6 text-[#e5a95c]"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          aria-hidden="true"
        >
          <rect x="4" y="11" width="16" height="10" rx="3" />
          <path d="M8 11V7a4 4 0 0 1 8 0v4" />
          <path
            d="M12 15.2c-.6-.7-1.7-.7-2.2 0-.5.6-.3 1.5.4 2.1L12 18.8l1.8-1.5c.7-.6.9-1.5.4-2.1-.5-.7-1.6-.7-2.2 0z"
            fill="#e5a95c"
            stroke="none"
          />
        </svg>
      </div>

      <p className="text-[11px] uppercase tracking-[0.26em] text-[#e5a95c] font-semibold mb-1.5">
        {recipient.toUpperCase()} UCHUN
      </p>
      <h1 className="font-serif-elegant text-3xl sm:text-4xl font-semibold text-[#fdf8f2] mb-2 text-balance">
        Bu maktub qulflangan
      </h1>
      <p className="text-xs sm:text-sm text-[#fdf8f2]/70 max-w-[270px] leading-relaxed mb-5">
        Ochish uchun faqat ikkimiz biladigan maxfiy kodni ter.
      </p>

      <div
        className={`flex items-center justify-center gap-3.5 mb-2 ${
          status === 'error' ? 'shake-error' : ''
        }`}
        aria-label={`Kiritilgan raqamlar: ${enteredPin.length} dan 4`}
      >
        {[0, 1, 2, 3].map((idx) => {
          const filled = idx < enteredPin.length;
          return (
            <span
              key={idx}
              className={`w-3 h-3 rounded-full border border-[#e5a95c]/60 transition-all duration-200 ${
                filled
                  ? 'bg-[#e5a95c] scale-125 shadow-[0_0_10px_#e5a95c]'
                  : 'bg-transparent'
              }`}
            />
          );
        })}
      </div>

      <p className="text-xs h-5 mb-4 tracking-wide" aria-live="polite">
        {status === 'success' ? (
          <span className="text-emerald-400 font-medium">Ochildi ❤️</span>
        ) : status === 'error' ? (
          <span className="text-rose-400 font-medium">
            Kod noto‘g‘ri, qayta urinib ko‘r
          </span>
        ) : showHint ? (
          <span className="text-[#e5a95c]/85">Maslahat: Tug&apos;ilgan yilimiz</span>
        ) : (
          <span className="text-[#e5a95c]/80">4 xonali maxfiy kodni kiriting</span>
        )}
      </p>

      <div className="grid grid-cols-3 gap-3.5 sm:gap-4 mb-5">
        {digits.map((digit) => (
          <button
            key={digit}
            type="button"
            onClick={() => handleDigit(digit)}
            disabled={status !== 'idle'}
            className="w-16 h-16 rounded-full bg-white/[0.04] border border-[#e5a95c]/20 text-[#fdf8f2] font-serif-elegant text-2xl font-semibold flex items-center justify-center shadow-[0_4px_15px_rgba(0,0,0,0.3)] transition-all duration-200 hover:bg-[#e5a95c]/15 hover:border-[#e5a95c]/60 hover:shadow-[0_0_20px_rgba(229,169,92,0.25)] hover:-translate-y-0.5 active:scale-90 active:bg-[#e5a95c]/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e5a95c] cursor-pointer tabular-nums"
          >
            {digit}
          </button>
        ))}

        <button
          type="button"
          onClick={handleClear}
          disabled={status !== 'idle'}
          title="Tozalash"
          aria-label="Kodni tozalash"
          className="w-16 h-16 rounded-full bg-white/[0.04] border border-[#e5a95c]/20 text-white/65 text-xs font-medium flex items-center justify-center shadow-[0_4px_15px_rgba(0,0,0,0.3)] transition-all duration-200 hover:bg-[#e5a95c]/15 hover:border-[#e5a95c]/60 active:scale-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e5a95c] cursor-pointer"
        >
          C
        </button>

        <button
          type="button"
          onClick={() => handleDigit('0')}
          disabled={status !== 'idle'}
          className="w-16 h-16 rounded-full bg-white/[0.04] border border-[#e5a95c]/20 text-[#fdf8f2] font-serif-elegant text-2xl font-semibold flex items-center justify-center shadow-[0_4px_15px_rgba(0,0,0,0.3)] transition-all duration-200 hover:bg-[#e5a95c]/15 hover:border-[#e5a95c]/60 hover:shadow-[0_0_20px_rgba(229,169,92,0.25)] hover:-translate-y-0.5 active:scale-90 active:bg-[#e5a95c]/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e5a95c] cursor-pointer tabular-nums"
        >
          0
        </button>

        <button
          type="button"
          onClick={handleBackspace}
          disabled={status !== 'idle'}
          title="O'chirish"
          aria-label="Oxirgi raqamni o'chirish"
          className="w-16 h-16 rounded-full bg-white/[0.04] border border-[#e5a95c]/20 text-white/65 flex items-center justify-center shadow-[0_4px_15px_rgba(0,0,0,0.3)] transition-all duration-200 hover:bg-[#e5a95c]/15 hover:border-[#e5a95c]/60 active:scale-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e5a95c] cursor-pointer"
        >
          <Delete className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
