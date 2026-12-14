export interface LetterConfig {
  recipient: string;
  sender: string;
  pin: string;
  showHint: boolean;
  memoryQuote: string;
  letter: string;
  customPhoto: string | null;
}

export const STORAGE_KEY = 'umida_letter_config_v3';

export const DEFAULT_CONFIG: LetterConfig = {
  recipient: 'Umida',
  sender: 'Shukurjon',
  pin: '2012',
  showHint: true,
  memoryQuote: '“Sen bilan har lahza — omonat emas, abadiy...”',
  letter: `Azizim Umida,

Bilaman, men xato qildim. Va buni yozib oqlash emas, tuzatish istayman.

Xafa qilganim uchun, ranjitganim uchun — meni kechir.

Sen mening eng to‘g‘ri qarorim, eng chiroyli odatimsan.`,
  customPhoto: null,
};

function encodeBase64Utf8(str: string): string {
  const bytes = new TextEncoder().encode(str);
  let binary = '';
  bytes.forEach((b) => {
    binary += String.fromCharCode(b);
  });
  return btoa(binary);
}

function decodeBase64Utf8(base64: string): string {
  const binary = atob(base64);
  const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0));
  return new TextDecoder().decode(bytes);
}

export function loadInitialConfig(): LetterConfig {
  try {
    const hash = window.location.hash;
    if (hash.startsWith('#m=')) {
      const encoded = decodeURIComponent(hash.slice(3));
      const parsed = JSON.parse(decodeBase64Utf8(encoded)) as Partial<LetterConfig>;
      return {
        ...DEFAULT_CONFIG,
        ...parsed,
        customPhoto: parsed.customPhoto ?? null,
      };
    }
  } catch {
    // Ignore malformed hash data
  }

  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved) as Partial<LetterConfig>;
      return {
        ...DEFAULT_CONFIG,
        ...parsed,
        customPhoto: parsed.customPhoto ?? null,
      };
    }
  } catch {
    // Ignore storage read failures
  }

  return { ...DEFAULT_CONFIG };
}

export function buildShareUrl(config: LetterConfig): string {
  const sharePayload: Omit<LetterConfig, 'customPhoto'> = {
    recipient: config.recipient,
    sender: config.sender,
    pin: config.pin,
    showHint: config.showHint,
    memoryQuote: config.memoryQuote,
    letter: config.letter,
  };
  const encoded = encodeURIComponent(encodeBase64Utf8(JSON.stringify(sharePayload)));
  const url = new URL(window.location.href);
  url.hash = `m=${encoded}`;
  return url.toString();
}
