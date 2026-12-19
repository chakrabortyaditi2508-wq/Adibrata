import { Heart } from 'lucide-react';
import { HeartfeltLetterConfig } from '../types';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';

interface HeartfeltLetterSectionProps {
  letter: HeartfeltLetterConfig;
}

export function HeartfeltLetterSection({ letter }: HeartfeltLetterSectionProps) {
  const { ref, isVisible } = useRevealOnScroll(0.1);

  return (
    <section
      id="letter"
      aria-labelledby="heartfelt-letter-heading"
      className="py-16 sm:py-24 px-5 sm:px-8 max-w-3xl mx-auto"
    >
      <div
        ref={ref}
        className={`reveal ${isVisible ? 'is-visible' : ''} relative`}
      >
        {/* Translucent washi tape anchoring the letter */}
        <span
          aria-hidden="true"
          className="washi-tape washi-blush pointer-events-none block w-28 h-7 mx-auto -mb-3.5 relative z-20 -rotate-1"
        />

        <article className="letter-lines relative z-10 rounded-2xl border border-[#E5DBD0] px-7 py-10 sm:px-14 sm:py-14 shadow-[0_22px_56px_-28px_rgba(45,36,32,0.22)]">
          <div className="flex items-center justify-between gap-4 mb-6">
            <p className="text-xs tracking-wide text-[#4D6048]">
              {letter.kicker}
            </p>
            <Heart
              className="w-4 h-4 text-[#C97C84] fill-[#EBCFD0]/60 shrink-0"
              aria-hidden="true"
            />
          </div>

          <h2
            id="heartfelt-letter-heading"
            className="font-serif italic text-3xl sm:text-[2.4rem] text-[#8A4B4E] leading-[1.2] mb-7"
          >
            {letter.title}
          </h2>

          <div className="space-y-5 text-[15px] sm:text-[16px] leading-[2] text-[#3B302B]">
            {letter.paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-10 pt-6 border-t border-[#E6DCD0] flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <p className="font-serif italic text-xl text-[#2D2420]">
              {letter.signOff}
            </p>
            <p className="text-xs text-[#675850]">
              {letter.dateLine}
            </p>
          </div>
        </article>
      </div>
    </section>
  );
}
