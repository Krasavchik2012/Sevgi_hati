import { useEffect, useRef, useState } from 'react';
import { Check, Copy, Trash2, X } from 'lucide-react';
import { buildShareUrl, DEFAULT_CONFIG, type LetterConfig } from '../types';

interface CustomizeModalProps {
  open: boolean;
  config: LetterConfig;
  onClose: () => void;
  onSave: (nextConfig: LetterConfig) => void;
  onReset: () => void;
}

function compressImageFile(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Rasmni o‘qib bo‘lmadi'));
    reader.onload = (ev) => {
      const dataUrl = ev.target?.result;
      if (typeof dataUrl !== 'string') {
        reject(new Error('Rasm formati noto‘g‘ri'));
        return;
      }
      const img = new Image();
      img.onerror = () => resolve(dataUrl);
      img.onload = () => {
        const maxSide = 800;
        let { width, height } = img;
        if (width > maxSide || height > maxSide) {
          const ratio = Math.min(maxSide / width, maxSide / height);
          width = Math.round(width * ratio);
          height = Math.round(height * ratio);
        }
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(dataUrl);
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', 0.82));
      };
      img.src = dataUrl;
    };
    reader.readAsDataURL(file);
  });
}

export function CustomizeModal({
  open,
  config,
  onClose,
  onSave,
  onReset,
}: CustomizeModalProps) {
  const [recipient, setRecipient] = useState(config.recipient);
  const [sender, setSender] = useState(config.sender);
  const [pin, setPin] = useState(config.pin);
  const [showHint, setShowHint] = useState(config.showHint);
  const [memoryQuote, setMemoryQuote] = useState(config.memoryQuote);
  const [letter, setLetter] = useState(config.letter);
  const [customPhoto, setCustomPhoto] = useState<string | null>(
    config.customPhoto,
  );
  const [feedback, setFeedback] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!open) return;
    setRecipient(config.recipient);
    setSender(config.sender);
    setPin(config.pin);
    setShowHint(config.showHint);
    setMemoryQuote(config.memoryQuote);
    setLetter(config.letter);
    setCustomPhoto(config.customPhoto);
    setFeedback(null);
    setCopied(false);
  }, [config, open]);

  if (!open) return null;

  const buildDraftConfig = (): LetterConfig => {
    const cleanPin = pin.replace(/\D/g, '').slice(0, 4);
    return {
      recipient: recipient.trim() || DEFAULT_CONFIG.recipient,
      sender: sender.trim() || DEFAULT_CONFIG.sender,
      pin: cleanPin.length === 4 ? cleanPin : DEFAULT_CONFIG.pin,
      showHint,
      memoryQuote: memoryQuote.trim() || DEFAULT_CONFIG.memoryQuote,
      letter: letter.trim() || DEFAULT_CONFIG.letter,
      customPhoto,
    };
  };

  const handlePhotoChange = async (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const file = event.target.files?.[0];
    if (!file) return;
    try {
      const compressed = await compressImageFile(file);
      setCustomPhoto(compressed);
    } catch {
      setFeedback('Rasm yuklashda xatolik yuz berdi');
    }
  };

  const handleSave = () => {
    const nextConfig = buildDraftConfig();
    onSave(nextConfig);
    setFeedback('O‘zgarishlar saqlandi!');
    window.setTimeout(() => {
      onClose();
    }, 650);
  };

  const handleCopyShareLink = async () => {
    const nextConfig = buildDraftConfig();
    onSave(nextConfig);
    const shareUrl = buildShareUrl(nextConfig);
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setFeedback('Ulashish havolasi nusxalandi!');
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.hash = new URL(shareUrl).hash;
      setFeedback('Havola manzil satriga qo‘shildi!');
    }
  };

  const handleReset = () => {
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
    onReset();
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="customize-modal-title"
    >
      <div className="bg-[#1e0710] border border-[#e5a95c]/30 rounded-2xl w-full max-w-md p-5 text-[#fdf8f2] shadow-2xl max-h-[90dvh] overflow-y-auto">
        <div className="flex justify-between items-center border-b border-white/10 pb-3 mb-4">
          <h3
            id="customize-modal-title"
            className="font-serif-elegant text-2xl font-semibold text-[#e5a95c]"
          >
            Maktubni moslash
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Yopish"
            className="min-w-[44px] min-h-[44px] -mr-2 flex items-center justify-center text-white/60 hover:text-white rounded-full transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-3.5 text-left text-xs">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label
                htmlFor="input-recipient"
                className="block text-white/75 mb-1"
              >
                Qizning ismi
              </label>
              <input
                id="input-recipient"
                type="text"
                value={recipient}
                onChange={(e) => setRecipient(e.target.value)}
                className="w-full rounded-lg bg-white/5 border border-white/15 px-3 py-2 text-white text-sm focus:outline-none focus:border-[#e5a95c]"
              />
            </div>
            <div>
              <label htmlFor="input-sender" className="block text-white/75 mb-1">
                Sizning ismingiz
              </label>
              <input
                id="input-sender"
                type="text"
                value={sender}
                onChange={(e) => setSender(e.target.value)}
                className="w-full rounded-lg bg-white/5 border border-white/15 px-3 py-2 text-white text-sm focus:outline-none focus:border-[#e5a95c]"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="input-pin" className="block text-white/75 mb-1">
                Maxfiy PIN (4 raqam)
              </label>
              <input
                id="input-pin"
                type="text"
                inputMode="numeric"
                maxLength={4}
                value={pin}
                onChange={(e) =>
                  setPin(e.target.value.replace(/\D/g, '').slice(0, 4))
                }
                className="w-full rounded-lg bg-white/5 border border-white/15 px-3 py-2 text-white text-sm tracking-widest tabular-nums focus:outline-none focus:border-[#e5a95c]"
              />
            </div>
            <div className="flex items-end">
              <label className="flex items-center gap-2 cursor-pointer text-white/80 pb-2 min-h-[40px]">
                <input
                  type="checkbox"
                  checked={showHint}
                  onChange={(e) => setShowHint(e.target.checked)}
                  className="accent-[#e5a95c] w-4 h-4"
                />
                <span>&quot;Tug&apos;ilgan yilimiz&quot; maslahati</span>
              </label>
            </div>
          </div>

          <div>
            <label htmlFor="input-quote" className="block text-white/75 mb-1">
              Xotira kartochkasi iborasi
            </label>
            <input
              id="input-quote"
              type="text"
              value={memoryQuote}
              onChange={(e) => setMemoryQuote(e.target.value)}
              className="w-full rounded-lg bg-white/5 border border-white/15 px-3 py-2 text-white text-sm focus:outline-none focus:border-[#e5a95c]"
            />
          </div>

          <div>
            <label htmlFor="input-photo" className="block text-white/75 mb-1">
              Xotira kartochkasi rasmi (ixtiyoriy)
            </label>
            <div className="flex items-center gap-2">
              <input
                ref={fileInputRef}
                id="input-photo"
                type="file"
                accept="image/*"
                onChange={handlePhotoChange}
                className="w-full text-xs text-white/70 file:mr-3 file:py-2 file:px-3 file:rounded-full file:border-0 file:bg-[#e5a95c]/20 file:text-[#e5a95c] hover:file:bg-[#e5a95c]/30 cursor-pointer"
              />
              {customPhoto && (
                <button
                  type="button"
                  onClick={() => {
                    setCustomPhoto(null);
                    if (fileInputRef.current) fileInputRef.current.value = '';
                  }}
                  title="Rasmni olib tashlash"
                  className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-lg bg-white/5 border border-white/10 text-rose-300 hover:bg-rose-500/15 cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          <div>
            <label htmlFor="input-letter" className="block text-white/75 mb-1">
              Konvert ichidagi maktub matni
            </label>
            <textarea
              id="input-letter"
              rows={5}
              value={letter}
              onChange={(e) => setLetter(e.target.value)}
              className="w-full rounded-lg bg-white/5 border border-white/15 p-3 text-white text-sm leading-relaxed focus:outline-none focus:border-[#e5a95c]"
            />
          </div>

          {feedback && (
            <p className="text-center text-emerald-400 text-xs py-1">
              {feedback}
            </p>
          )}

          <div className="flex flex-col gap-2.5 pt-1">
            <div className="flex gap-2.5">
              <button
                type="button"
                onClick={handleSave}
                className="flex-1 min-h-[44px] rounded-full bg-gradient-to-br from-[#e5a95c] to-[#c98638] text-[#1c070e] font-semibold text-sm shadow-[0_8px_20px_rgba(229,169,92,0.28)] hover:brightness-105 active:scale-95 transition cursor-pointer"
              >
                Saqlash va Qo‘llash
              </button>
              <button
                type="button"
                onClick={handleReset}
                className="min-h-[44px] rounded-full border border-[#e5a95c]/45 bg-[#19060d]/75 text-[#f7d49e] px-4 text-xs hover:bg-[#e5a95c]/15 transition cursor-pointer whitespace-nowrap"
              >
                Asliga qaytarish
              </button>
            </div>

            <button
              type="button"
              onClick={handleCopyShareLink}
              className="min-h-[42px] w-full rounded-full border border-white/15 bg-white/5 text-white/85 text-xs font-medium flex items-center justify-center gap-2 hover:bg-white/10 transition cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Nusxalandi</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-[#e5a95c]" />
                  <span>Ulashish havolasini nusxalash</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
