import { FormEvent, useState } from 'react';
import { Heart, Lock, Sparkles } from 'lucide-react';
import { PasscodeConfig } from '../types';

interface PasscodeGateProps {
  config: PasscodeConfig;
  onUnlock: () => void;
}

export function PasscodeGate({ config, onUnlock }: PasscodeGateProps) {
  const [answer, setAnswer] = useState('');
  const [error, setError] = useState('');
  const [showHint, setShowHint] = useState(false);
  const [shaking, setShaking] = useState(false);
  const [unlocking, setUnlocking] = useState(false);

  const normalize = (value: string) =>
    value.trim().toLowerCase().replace(/\s+/g, ' ');

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const cleaned = normalize(answer);

    if (!cleaned) {
      setError('Type your answer to open our scrapbook.');
      setShaking(true);
      setTimeout(() => setShaking(false), 400);
      return;
    }

    const isMatch = config.acceptedAnswers.some(
      (candidate) => normalize(candidate) === cleaned
    );

    if (isMatch) {
      setError('');
      setUnlocking(true);
      setTimeout(() => {
        onUnlock();
      }, 360);
    } else {
      setError(config.errorMessage);
      setShaking(true);
      setTimeout(() => setShaking(false), 400);
    }
  };

  return (
    <main className="paper-surface min-h-screen w-full flex items-center justify-center px-5 py-12 relative overflow-hidden">
      {/* Subtle botanical sage line illustration in background corner */}
      <svg
        aria-hidden="true"
        viewBox="0 0 240 240"
        className="pointer-events-none select-none absolute -top-10 -right-10 w-64 h-64 text-[#8EA388]/25"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      >
        <path d="M180 10 C 145 75, 110 130, 52 212" />
        <path d="M150 56 C 122 50, 108 62, 104 82 C 124 80, 140 70, 150 56 Z" />
        <path d="M132 88 C 156 80, 174 88, 178 108 C 158 110, 140 102, 132 88 Z" />
        <path d="M108 124 C 82 118, 66 130, 62 148 C 82 148, 98 138, 108 124 Z" />
        <path d="M90 154 C 114 148, 130 156, 134 176 C 114 176, 98 168, 90 154 Z" />
      </svg>

      <svg
        aria-hidden="true"
        viewBox="0 0 240 240"
        className="pointer-events-none select-none absolute -bottom-12 -left-12 w-64 h-64 text-[#D9A7A0]/25"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      >
        <path d="M40 220 C 75 155, 115 105, 180 36" />
        <path d="M78 166 C 68 138, 78 122, 98 120 C 98 140, 90 156, 78 166 Z" />
        <path d="M108 132 C 134 136, 150 126, 152 106 C 132 106, 118 116, 108 132 Z" />
        <path d="M136 92 C 128 68, 136 52, 154 48 C 154 68, 146 82, 136 92 Z" />
      </svg>

      <section
        className={`relative w-full max-w-md transition-all duration-300 ${
          unlocking ? 'opacity-0 scale-[0.98] -translate-y-2' : 'opacity-100 scale-100'
        } ${shaking ? 'animate-shake' : ''}`}
      >
        {/* Top piece of translucent washi tape holding the stationery card */}
        <div
          aria-hidden="true"
          className="washi-tape washi-sage w-28 h-7 mx-auto -mb-3.5 relative z-20 -rotate-2"
        />

        <div className="bg-[#FFFDF9] rounded-2xl px-7 py-10 sm:px-10 sm:py-12 border border-[#E5DBD0] shadow-[0_18px_50px_-24px_rgba(45,36,32,0.22)] relative z-10 text-center">
          {/* Embossed wax seal emblem */}
          <div className="mx-auto mb-6 w-14 h-14 rounded-full bg-[#EBCFD0] border border-[#DFBABA] flex items-center justify-center shadow-[inset_0_2px_4px_rgba(255,255,255,0.65),0_4px_12px_-4px_rgba(138,75,78,0.28)]">
            <Heart className="w-6 h-6 text-[#8A4B4E] fill-[#8A4B4E]/25" strokeWidth={1.7} />
          </div>

          <p className="text-xs tracking-wide text-[#675850] mb-2">
            Private keepsake · October 19 – December 19
          </p>

          <h1 className="text-3xl sm:text-[2.1rem] leading-[1.15] text-[#2D2420] mb-3">
            A little book just for you
          </h1>

          <p className="text-[15px] leading-relaxed text-[#675850] mb-7">
            Before you flip through our first sixty days, answer one tiny question.
          </p>

          <form onSubmit={handleSubmit} className="space-y-4 text-left" noValidate>
            <div>
              <label
                htmlFor="secret-answer"
                className="block font-serif text-lg text-[#2D2420] mb-2.5 text-center"
              >
                {config.question}
              </label>

              <div className="relative">
                <Lock
                  className="w-4 h-4 text-[#8A4B4E]/70 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  id="secret-answer"
                  type="text"
                  value={answer}
                  onChange={(e) => {
                    setAnswer(e.target.value);
                    if (error) setError('');
                  }}
                  placeholder={config.placeholder}
                  autoComplete="off"
                  autoFocus
                  className="w-full min-h-[48px] pl-10 pr-4 py-3 rounded-xl bg-[#FAF6F0] border border-[#DFD3C6] text-[#2D2420] placeholder:text-[#9A8B81] text-[15px] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8A4B4E]/45 focus-visible:border-[#8A4B4E] transition-colors"
                />
              </div>

              {error && (
                <p
                  role="alert"
                  className="mt-2 text-xs text-[#8A4B4E] text-center font-medium"
                >
                  {error}
                </p>
              )}
            </div>

            <button
              type="submit"
              className="w-full min-h-[48px] py-3 px-6 rounded-xl bg-[#8A4B4E] hover:bg-[#733D40] active:scale-[0.99] text-[#FFFDF9] text-[15px] font-medium transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8A4B4E]/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFFDF9] flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer"
            >
              <span>Unlock our scrapbook</span>
              <Sparkles className="w-4 h-4" aria-hidden="true" />
            </button>
          </form>

          <div className="mt-5">
            <button
              type="button"
              onClick={() => setShowHint((prev) => !prev)}
              className="min-h-[40px] px-3 text-xs text-[#4D6048] hover:text-[#2D2420] underline underline-offset-4 decoration-[#A8B8A2] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4D6048]/40 rounded-md"
            >
              {showHint ? 'Hide hint' : 'Need a tiny hint?'}
            </button>

            {showHint && (
              <p className="mt-1.5 text-xs text-[#675850] italic leading-relaxed">
                {config.hint}
              </p>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
