export interface MemoryItem {
  id: string;
  image: string;
  alt: string;
  title: string;
  date: string;
  location: string;
  caption: string;
  note: string;
  tiltDeg: number;
  tapeStyle: 'blush' | 'sage' | 'cream';
  tapePosition: 'center' | 'left' | 'right';
  objectPosition?: string;
  imageRotate?: -90 | 0 | 90 | 180;
  fit?: 'cover' | 'contain';
}

export interface TimelineMilestone {
  id: string;
  label: string;
  title: string;
  description: string;
  accent: 'blush' | 'sage';
}

export interface HeartfeltLetterConfig {
  kicker: string;
  title: string;
  paragraphs: string[];
  signOff: string;
  dateLine: string;
}

export interface OpenWhenLetter {
  id: string;
  prompt: string;
  subtitle: string;
  dateLabel: string;
  salutation: string;
  body: string[];
  signOff: string;
  sealColor: 'blush' | 'sage' | 'rose';
}

export interface PasscodeConfig {
  question: string;
  placeholder: string;
  hint: string;
  acceptedAnswers: string[];
  errorMessage: string;
}

export interface AnniversaryConfig {
  /** Start date in YYYY-MM-DD format (interpreted in local time at 00:00:00) */
  startDateIso: string;
  headline: string;
  quote: string;
  heroCaption: string;
  footerText: string;
}
