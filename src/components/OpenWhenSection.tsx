import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Heart, X } from 'lucide-react';
import { OpenWhenLetter } from '../types';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';

interface OpenWhenSectionProps {
  letters: OpenWhenLetter[];
}

export function OpenWhenSection({ letters }: OpenWhenSectionProps) {
  const { ref, isVisible } = useRevealOnScroll(0.08);
  const [selectedLetter, setSelectedLetter] = useState<OpenWhenLetter | null>(null);
  const [openedIds, setOpenedIds] = useState<string[]>([]);

  const handleOpen = (letter: OpenWhenLetter) => {
    setSelectedLetter(letter);
    setOpenedIds((prev) => (prev.includes(letter.id) ? prev : [...prev, letter.id]));
  };

  useEffect(() => {
    if (!selectedLetter) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelectedLetter(null);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedLetter]);

  const getSealStyles = (seal: OpenWhenLetter['sealColor']) => {
    if (seal === 'sage') {
      return {
        bg: 'bg-[#7F9579]',
        border: 'border-[#6B8065]',
        tint: 'bg-[#EDF1EA]',
        flap: 'fill-[#E2E9DD]',
        leftFold: 'fill-[#EDF2EA]',
        rightFold: 'fill-[#E6ECE2]',
        bottomFold: 'fill-[#F3F6F1]',
      };
    }
    if (seal === 'rose') {
      return {
        bg: 'bg-[#9A595C]',
        border: 'border-[#84484B]',
        tint: 'bg-[#F5E7E7]',
        flap: 'fill-[#EAD4D4]',
        leftFold: 'fill-[#F3E4E4]',
        rightFold: 'fill-[#EEDCDC]',
        bottomFold: 'fill-[#F9F0F0]',
      };
    }
    return {
      bg: 'bg-[#C98E90]',
      border: 'border-[#B47779]',
      tint: 'bg-[#F6E6E5]',
      flap: 'fill-[#EED7D7]',
      leftFold: 'fill-[#F5E6E5]',
      rightFold: 'fill-[#F0DEDC]',
      bottomFold: 'fill-[#FAF0EF]',
    };
  };

  return (
    <section
      id="letters"
      aria-labelledby="letters-heading"
      className="py-16 sm:py-24 px-5 sm:px-8 max-w-6xl mx-auto"
    >
      <div
        ref={ref}
        className={`reveal ${isVisible ? 'is-visible' : ''}`}
      >
        <div className="text-center max-w-xl mx-auto mb-14">
          <p className="text-xs tracking-wide text-[#4D6048] mb-2">
            Sealed notes · Tap an envelope to open
          </p>
          <h2
            id="letters-heading"
            className="text-3xl sm:text-4xl text-[#2D2420] leading-[1.15]"
          >
            Open when you need me
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-[#675850]">
            Three little letters tucked away for the days ahead — save them whenever your heart asks.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {letters.map((letter) => {
            const isOpened = openedIds.includes(letter.id);
            const styles = getSealStyles(letter.sealColor);

            return (
              <button
                key={letter.id}
                type="button"
                onClick={() => handleOpen(letter)}
                className={`envelope-card ${isOpened ? 'is-open' : ''} group text-left w-full cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8A4B4E]/55 focus-visible:ring-offset-4 focus-visible:ring-offset-[#FAF6F0] rounded-2xl`}
              >
                <div className="envelope-perspective relative w-full aspect-[4/3] rounded-xl shadow-[0_14px_34px_-18px_rgba(45,36,32,0.22)]">
                  {/* Envelope back body */}
                  <div className={`absolute inset-0 rounded-xl ${styles.tint} border border-[#E2D7CA] overflow-hidden`}>
                    {/* Peeking inner stationery sheet */}
                    <div className="envelope-letter-peek absolute inset-x-4 top-5 bottom-3 bg-[#FFFDF9] rounded-t-md border border-[#EDE5DA] px-4 pt-4 shadow-sm">
                      <div className="h-1.5 w-16 rounded-full bg-[#E6DCD0] mb-2.5" />
                      <div className="h-1 w-full rounded-full bg-[#F1EAE1] mb-2" />
                      <div className="h-1 w-5/6 rounded-full bg-[#F1EAE1] mb-2" />
                      <div className="h-1 w-2/3 rounded-full bg-[#F1EAE1]" />
                    </div>

                    {/* Envelope side and bottom folds */}
                    <svg
                      viewBox="0 0 400 300"
                      preserveAspectRatio="none"
                      aria-hidden="true"
                      className="absolute inset-0 w-full h-full pointer-events-none"
                    >
                      <polygon points="0,0 200,158 0,300" className={styles.leftFold} />
                      <polygon points="400,0 200,158 400,300" className={styles.rightFold} />
                      <polygon points="0,300 200,140 400,300" className={styles.bottomFold} />
                      <path
                        d="M0 300 L200 140 L400 300"
                        fill="none"
                        stroke="rgba(45,36,32,0.06)"
                        strokeWidth="1.5"
                      />
                    </svg>
                  </div>

                  {/* Animated top triangular flap */}
                  <div className="envelope-flap absolute inset-x-0 top-0 h-[56%] z-10 pointer-events-none">
                    <svg
                      viewBox="0 0 400 170"
                      preserveAspectRatio="none"
                      aria-hidden="true"
                      className="w-full h-full drop-shadow-[0_3px_4px_rgba(45,36,32,0.08)]"
                    >
                      <polygon
                        points="0,0 400,0 200,165"
                        className={styles.flap}
                      />
                      <path
                        d="M0 0 L200 165 L400 0"
                        fill="none"
                        stroke="rgba(45,36,32,0.07)"
                        strokeWidth="1.5"
                      />
                    </svg>
                  </div>

                  {/* Wax seal */}
                  <div
                    className={`absolute left-1/2 top-[52%] -translate-x-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full ${styles.bg} ${styles.border} border flex items-center justify-center shadow-[0_6px_14px_-4px_rgba(45,36,32,0.3),inset_0_2px_3px_rgba(255,255,255,0.32)] transition-transform duration-200 group-hover:scale-105`}
                  >
                    <Heart className="w-5 h-5 text-[#FFFDF9] fill-[#FFFDF9]/25" strokeWidth={1.7} aria-hidden="true" />
                  </div>
                </div>

                {/* Clean caption beneath envelope */}
                <div className="pt-4 text-center px-2">
                  <h3 className="font-serif text-xl text-[#2D2420] leading-snug group-hover:text-[#8A4B4E] transition-colors">
                    {letter.prompt}
                  </h3>
                  <p className="mt-1 text-xs text-[#675850]">
                    {letter.subtitle}
                    <span aria-hidden="true" className="mx-1.5">·</span>
                    <span>{isOpened ? 'Opened' : 'Tap to read'}</span>
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Opened letter modal rendered in a full-screen portal above any transformed section */}
      {selectedLetter &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="letter-modal-title"
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          >
            {/* Dark dimmed backdrop behind the letter card */}
            <div
              aria-hidden="true"
              className="fixed inset-0 bg-[#241C18]/65 backdrop-blur-sm z-40"
              onClick={() => setSelectedLetter(null)}
            />

            {/* Solid warm cream letter card positioned above the backdrop */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative z-50 w-full max-w-xl max-h-[88vh] overflow-y-auto overscroll-contain bg-[#FAF6F0] text-[#2D2420] rounded-2xl border border-[#DFD3C6] px-6 py-8 sm:px-10 sm:py-11 shadow-[0_32px_90px_-20px_rgba(20,14,11,0.55)]"
            >
              {/* Top close bar for unmistakable visibility on mobile & desktop */}
              <div className="flex items-center justify-between gap-4 mb-5">
                <p className="text-xs font-medium text-[#675850]">
                  {selectedLetter.dateLabel}
                </p>

                <button
                  type="button"
                  onClick={() => setSelectedLetter(null)}
                  aria-label="Close letter"
                  autoFocus
                  className="min-h-[44px] min-w-[44px] px-3 rounded-full bg-[#EFE7DC] hover:bg-[#EBCFD0] text-[#2D2420] border border-[#D8CBBF] inline-flex items-center justify-center gap-1.5 text-xs font-medium transition-colors cursor-pointer shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8A4B4E]/60"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                  <span>Close</span>
                </button>
              </div>

              <h3
                id="letter-modal-title"
                className="font-serif text-2xl sm:text-3xl text-[#2D2420] leading-tight mb-5"
              >
                {selectedLetter.prompt}
              </h3>

              <p className="font-serif italic text-lg text-[#8A4B4E] mb-4">
                {selectedLetter.salutation}
              </p>

              <div className="space-y-4 text-[15px] sm:text-[16px] leading-[1.85] text-[#2D2420]">
                {selectedLetter.body.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-8 pt-5 flex flex-wrap items-center justify-between gap-4 border-t border-[#E0D5C8]">
                <p className="font-serif italic text-lg text-[#2D2420]">
                  {selectedLetter.signOff}
                </p>
                <button
                  type="button"
                  onClick={() => setSelectedLetter(null)}
                  className="min-h-[44px] px-5 py-2 rounded-full bg-[#8A4B4E] hover:bg-[#733D40] text-[#FFFDF9] text-xs font-medium transition-colors cursor-pointer whitespace-nowrap"
                >
                  Close letter
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}
