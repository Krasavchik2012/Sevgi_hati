interface MemoryStageProps {
  memoryQuote: string;
  customPhoto: string | null;
  onNext: () => void;
}

export function MemoryStage({
  memoryQuote,
  customPhoto,
  onNext,
}: MemoryStageProps) {
  return (
    <div className="flex flex-col items-center text-center w-full max-w-[380px]">
      <div className="w-full max-w-[340px] rounded-[14px] p-5 pb-6 bg-gradient-to-br from-[#fffdf9] to-[#f5ebe0] text-[#2b181e] shadow-[0_22px_55px_rgba(0,0,0,0.65),0_0_0_1px_rgba(229,169,92,0.25)] transition-transform duration-300 hover:-translate-y-1 hover:-rotate-[0.4deg] mb-6">
        <p className="text-[10px] uppercase tracking-[0.22em] text-[#9b6b43] font-semibold mb-2">
          BIZNING XOTIRALARIMIZ
        </p>
        <p className="font-serif-elegant italic text-lg sm:text-xl text-[#2c181d] leading-snug mb-4">
          {memoryQuote}
        </p>

        <div className="w-full aspect-[4/3] rounded-lg bg-[#f3e6d8] border border-[#e3cdb7] flex items-center justify-center overflow-hidden relative">
          {customPhoto ? (
            <img
              src={customPhoto}
              alt="Bizning xotira rasmi"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          ) : (
            <svg
              viewBox="0 0 260 190"
              className="w-4/5 h-4/5"
              aria-label="Qo'l ushlashib turgan ikki qo'l va yurak rasmi"
            >
              <circle cx="130" cy="68" r="28" fill="#e63956" opacity="0.12" />
              <path
                d="M130 82 C130 82 110 68 110 56 C110 49 116 44 122 44 C126 44 129 46 130 49 C131 46 134 44 138 44 C144 44 150 49 150 56 C150 68 130 82 130 82 Z"
                fill="#c92a42"
                stroke="#9e192e"
                strokeWidth="1.5"
              />
              <path
                d="M98 48 L100 53 L105 55 L100 57 L98 62 L96 57 L91 55 L96 53 Z"
                fill="#d99245"
                opacity="0.8"
              />
              <path
                d="M162 42 L163.5 46 L167.5 47.5 L163.5 49 L162 53 L160.5 49 L156.5 47.5 L160.5 46 Z"
                fill="#d99245"
                opacity="0.8"
              />
              <path
                d="M22 135 C52 132 76 122 96 116 C108 112 122 112 132 118 C139 122 136 129 127 129 C117 129 109 127 104 128"
                fill="none"
                stroke="#3a2328"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
              <path
                d="M22 154 C54 152 84 148 110 144 C124 142 138 139 144 133"
                fill="none"
                stroke="#3a2328"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
              <path
                d="M238 124 C206 123 180 116 158 114 C144 113 134 117 128 123"
                fill="none"
                stroke="#3a2328"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
              <path
                d="M238 145 C204 145 176 146 152 142 C138 140 124 136 116 132"
                fill="none"
                stroke="#3a2328"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
              <path
                d="M122 135 C128 138 136 137 141 132"
                fill="none"
                stroke="#3a2328"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <path
                d="M115 140 C123 144 132 143 138 138"
                fill="none"
                stroke="#3a2328"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          )}
        </div>
      </div>

      <button
        type="button"
        onClick={onNext}
        className="min-h-[44px] bg-[#19060d]/75 text-[#f7d49e] border border-[#e5a95c]/45 rounded-full px-7 py-2.5 text-sm font-medium flex items-center gap-2 transition-all duration-200 hover:bg-[#e5a95c]/15 hover:border-[#e5a95c] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e5a95c] cursor-pointer whitespace-nowrap"
      >
        <span>Yana bir narsa bor</span>
        <span aria-hidden="true">→</span>
      </button>
    </div>
  );
}
