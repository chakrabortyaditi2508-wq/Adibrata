import { useEffect, useState } from 'react';
import { ArrowDown, Lock } from 'lucide-react';
import {
  AnniversaryConfig,
  HeartfeltLetterConfig,
  MemoryItem,
  OpenWhenLetter,
  PasscodeConfig,
  TimelineMilestone,
} from './types';
import { PasscodeGate } from './components/PasscodeGate';
import { CounterStrip } from './components/CounterStrip';
import { PolaroidGallery } from './components/PolaroidGallery';
import { LightboxModal } from './components/LightboxModal';
import { TimelineSection } from './components/TimelineSection';
import { HeartfeltLetterSection } from './components/HeartfeltLetterSection';
import { OpenWhenSection } from './components/OpenWhenSection';
import {
  fileToResizedDataUrl,
  loadSavedPhotos,
  savePhotosMap,
} from './utils/imageStorage';

/* ============================================================================
 *  EASY-TO-EDIT SCRAPBOOK CONTENT
 *  Update your passcode question, anniversary date, photo URLs, dates, notes,
 *  timeline milestones, heartfelt letter, and "Open When" envelopes here.
 * ============================================================================ */

const SESSION_STORAGE_KEY = 'scrapbook_unlocked';

const ANNIVERSARY_CONFIG: AnniversaryConfig = {
  startDateIso: '2026-10-19',
  headline: 'Happy 2 Months, My Favorite Person!',
  quote:
    'Sixty days of us, from university friends who laughed during an internship to late-night games, shared smiles, and finding our home in each other. On Ashtami, we chose forever—and today, two months later, you remain my favorite chapter. ❤️',
  heroCaption: 'Day 01 · Ashtami · Oct 19, 2026',
  footerText: 'Made with all my heart for you • 2 Months and counting',
};

const PASSCODE_CONFIG: PasscodeConfig = {
  question: 'What date did our story officially begin?',
  placeholder: 'e.g. Oct 19',
  hint: 'Think back to Ashtami during Durga Puja — try typing "Oct 19" or "10/19".',
  acceptedAnswers: [
    'oct 19',
    'october 19',
    'oct 19 2026',
    'oct 19, 2026',
    'october 19 2026',
    'october 19, 2026',
    '10/19',
    '10-19',
    '10/19/2026',
    '19 oct',
    '19 october',
    '2026-10-19',
    'ashtami',
  ],
  errorMessage: 'Almost! Give it one more guess — or peek at the tiny hint below.',
};

const HERO_PHOTOS: MemoryItem[] = [
  {
    id: 'hero-movie-date',
    image: '/assets/aistudio/Movie_Date_5_7793e888.jpeg',
    alt: 'Holding hands together in a movie theater',
    title: 'Holding hands',
    date: '',
    location: '',
    caption: 'Holding hands in the quiet dark',
    note: 'I still smile every time I look at this photo. The screen was right in front of us, yet holding your hand was easily my favorite part of the whole time.',
    tiltDeg: -2.5,
    tapeStyle: 'blush',
    tapePosition: 'left',
    objectPosition: '50% 76%',
    fit: 'contain',
  },
  {
    id: 'hero-eyes',
    image: '/assets/aistudio/Eyes_5ba64cbc.jpeg',
    alt: 'Close-up of both of our eyes glowing side by side in warm golden sunlight',
    title: 'Golden light',
    date: '',
    location: '',
    caption: 'My favorite view',
    note: 'Just a soft patch of warm sunlight and the calmest feeling of being completely seen. Every time I catch your look, it still makes me smile.',
    tiltDeg: 5,
    tapeStyle: 'sage',
    tapePosition: 'right',
    imageRotate: -90,
  },
];

/* Drop your own gallery photos into /public/photos/ (e.g. photo1.jpg)
 * and set each `image` below to '/photos/photo1.jpg'. */
const SCRAPBOOK_MEMORIES: MemoryItem[] = [
  {
    id: 'memory-1',
    image: '', // e.g. '/photos/photo1.jpg'
    alt: 'A sweet selfie together',
    title: 'Sweetest moment',
    date: '',
    location: '',
    caption: 'My favorite kind of selfie.',
    note: 'No caption really does justice to how happy this little moment makes me. Just your closeness, a warm smile, and feeling completely lucky to have you by my side.',
    tiltDeg: -2.2,
    tapeStyle: 'blush',
    tapePosition: 'center',
  },
  {
    id: 'memory-2',
    image: '', // e.g. '/photos/photo2.jpg'
    alt: 'Mirror selfie together',
    title: 'Mirror selfie',
    date: '',
    location: '',
    caption: 'Us being effortlessly us.',
    note: 'One quick mirror selfie that turned into a photo I keep coming back to. Easy smiles, comfortable company, and the kind of warmth that makes every outing better.',
    tiltDeg: 1.9,
    tapeStyle: 'sage',
    tapePosition: 'right',
  },
  {
    id: 'memory-3',
    image: '', // e.g. '/photos/photo3.jpg'
    alt: 'Smiling side by side',
    title: 'Side by side',
    date: '',
    location: '',
    caption: 'Best seat in the room.',
    note: "Half the time I wasn't even watching what was in front of us — just glancing over and smiling because you were right there beside me.",
    tiltDeg: -1.4,
    tapeStyle: 'cream',
    tapePosition: 'left',
  },
  {
    id: 'memory-4',
    image: '', // e.g. '/photos/photo4.jpg'
    alt: 'Smiling together outdoors',
    title: 'Golden smiles',
    date: '',
    location: '',
    caption: 'Just a really good day.',
    note: 'Nothing fancy needed — just stepping out together, catching the light, and turning a simple moment into a memory I want to keep.',
    tiltDeg: 2.3,
    tapeStyle: 'blush',
    tapePosition: 'left',
  },
  {
    id: 'memory-5',
    image: '', // e.g. '/photos/photo5.jpg'
    alt: 'Resting head gently on shoulder',
    title: 'Quiet comfort',
    date: '',
    location: '',
    caption: 'My favorite place to lean.',
    note: 'This photo feels like a deep breath after a busy week. Soft smiles, calm silence, and that comforting feeling of being completely at home next to you.',
    tiltDeg: -2.0,
    tapeStyle: 'sage',
    tapePosition: 'center',
  },
  {
    id: 'memory-6',
    image: '', // e.g. '/photos/photo6.jpg'
    alt: 'Sunny outdoor selfie together',
    title: 'Sunlit smiles',
    date: '',
    location: '',
    caption: 'Always brighter with you.',
    note: "Fresh air, bright sunlight, and the easiest laughs. Wherever we end up going, it always turns out to be a better day as soon as you're there.",
    tiltDeg: 1.6,
    tapeStyle: 'cream',
    tapePosition: 'right',
  },
];

const TIMELINE_MILESTONES: TimelineMilestone[] = [
  {
    id: 't1',
    label: 'The Beginning • University Days',
    title: 'Where it all quietly began',
    description:
      'Meeting as university friends during an internship. Endless chats and laughs that started something special.',
    accent: 'blush',
  },
  {
    id: 't2',
    label: 'Months Later • Friendship',
    title: 'Becoming part of each other’s days',
    description:
      "Getting closer over several months, becoming a natural, effortless part of each other's daily lives.",
    accent: 'sage',
  },
  {
    id: 't3',
    label: 'The Shift • Flirting & Gaming',
    title: 'When friendly turned into butterflies',
    description:
      'Inside jokes, flirting, and late-night games together that brought us closer than ever.',
    accent: 'blush',
  },
  {
    id: 't4',
    label: 'Day 01 • October 19, 2026',
    title: 'Making it official on Ashtami',
    description:
      'Officially together on Ashtami day of Durga Puja, amid festive lights.',
    accent: 'sage',
  },
  {
    id: 't5',
    label: 'Day 31 • November 19, 2026',
    title: 'One month together',
    description:
      'Celebrating one month of late-night calls and endless laughter.',
    accent: 'blush',
  },
  {
    id: 't6',
    label: 'Day 60 • December 19, 2026',
    title: 'Two months & counting',
    description:
      'Today marks 2 months completed. Sixty days of choosing each other every single day.',
    accent: 'sage',
  },
];

const HEARTFELT_LETTER: HeartfeltLetterConfig = {
  kicker: 'A note from me to you · Day 60',
  title: 'My favorite plot twist,',
  paragraphs: [
    'If you had told me back when we were just university friends chatting and laughing during an internship that you would become my favorite person in the whole world, I probably would have laughed in disbelief. Back then, you were simply the easiest person to talk to — the one who made long days lighter without even trying.',
    'Then months passed, and friendship gently grew into something softer. Our ordinary chats turned into playful teasing, inside jokes nobody else would understand, and late-night games where winning stopped mattering because I was just happy to hear you on the other end. Somewhere in those quiet, glowing hours, you stopped being just a part of my day and started feeling like my home.',
    'When we finally made it official on Ashtami — October 19, 2026 — surrounded by all the warmth and festive lights of Durga Puja, everything clicked into place with a calm I had never felt before. It felt less like starting over and more like finally saying yes to what my heart already knew.',
    'Today marks two whole months of us — sixty days of feeling safe, deeply chosen, and genuinely happy in the simplest moments. Thank you for the patience, the late-night calls, the steady kindness, and the way you make me smile at my phone like an idiot. Out of every chapter we have shared from campus to now, choosing you will always be my favorite plot twist.',
  ],
  signOff: 'Always yours, with all my heart ❤️',
  dateLine: 'December 19, 2026',
};

const OPEN_WHEN_LETTERS: OpenWhenLetter[] = [
  {
    id: 'moment-i-knew',
    prompt: 'The moment I knew',
    subtitle: 'Late-night games & quiet smiles',
    dateLabel: 'Envelope 01 · December 19, 2026',
    salutation: 'My favorite person,',
    body: [
      "It wasn’t one huge cinematic cliché. It was realizing that during our late-night games, I wasn't even focused on the screen anymore—I was just smiling because you were on the other end, turning ordinary nights into memories I’d want to replay forever.",
    ],
    signOff: 'Always yours',
    sealColor: 'blush',
  },
  {
    id: 'ashtami-promise',
    prompt: 'My Ashtami promise',
    subtitle: 'October 19, under the Puja lights',
    dateLabel: 'Envelope 02 · December 19, 2026',
    salutation: 'My love,',
    body: [
      "On October 19, under all those Durga Puja lights, we made it official. My promise to you isn't just for the happy days—it's to keep being your safe space, your biggest cheerleader, and the girl who still gets butterflies over your texts, even after two months and a hundred more to come.",
    ],
    signOff: 'Forever in your corner',
    sealColor: 'sage',
  },
  {
    id: 'how-loved-you-are',
    prompt: 'If you ever forget how loved you are',
    subtitle: 'Read this slowly whenever you need it',
    dateLabel: 'Envelope 03 · December 19, 2026',
    salutation: 'Hey you,',
    body: [
      'Read this slowly: You are my favorite person to talk to, my comfort on hard days, and the best thing that ever came out of our shared campus chapters. No matter how busy life gets, you are always worth the time, the effort, and all of my heart.',
    ],
    signOff: 'With all of my heart',
    sealColor: 'rose',
  },
];

/* ============================================================================
 *  MAIN APPLICATION
 * ============================================================================ */

export default function App() {
  const [isUnlocked, setIsUnlocked] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem(SESSION_STORAGE_KEY) === 'true';
    } catch {
      return false;
    }
  });

  const [selectedMemoryId, setSelectedMemoryId] = useState<string | null>(null);
  const [savedPhotos, setSavedPhotos] = useState<Record<string, string>>(() =>
    loadSavedPhotos()
  );

  useEffect(() => {
    if (isUnlocked) {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [isUnlocked]);

  const handleUnlock = () => {
    try {
      sessionStorage.setItem(SESSION_STORAGE_KEY, 'true');
    } catch {
      // sessionStorage may be unavailable in restricted contexts
    }
    setIsUnlocked(true);
  };

  const handleRelock = () => {
    try {
      sessionStorage.removeItem(SESSION_STORAGE_KEY);
    } catch {
      // ignore storage errors
    }
    setSelectedMemoryId(null);
    setIsUnlocked(false);
  };

  const handleUploadPhoto = async (memoryId: string, file: File) => {
    try {
      const dataUrl = await fileToResizedDataUrl(file);
      setSavedPhotos((prev) => {
        const next = { ...prev, [memoryId]: dataUrl };
        savePhotosMap(next);
        return next;
      });
    } catch {
      // ignore unreadable file errors
    }
  };

  const handleRemovePhoto = (memoryId: string) => {
    setSavedPhotos((prev) => {
      const next = { ...prev };
      delete next[memoryId];
      savePhotosMap(next);
      return next;
    });
  };

  if (!isUnlocked) {
    return <PasscodeGate config={PASSCODE_CONFIG} onUnlock={handleUnlock} />;
  }

  const heroPrimaryPhoto = HERO_PHOTOS[0];
  const heroSecondaryPhoto = HERO_PHOTOS[1];
  const galleryMemories: MemoryItem[] = SCRAPBOOK_MEMORIES.map((item) => ({
    ...item,
    image: savedPhotos[item.id] || item.image,
  }));
  const editableGalleryIds = new Set(SCRAPBOOK_MEMORIES.map((m) => m.id));
  const allLightboxMemories = [...HERO_PHOTOS, ...galleryMemories];
  const selectedMemory =
    selectedMemoryId !== null
      ? allLightboxMemories.find((m) => m.id === selectedMemoryId) ?? null
      : null;

  return (
    <div className="paper-surface min-h-screen flex flex-col animate-unlock">
      {/* Compact 3-zone sticky top bar (56px high, well within 15% mobile cap) */}
      <header className="sticky top-0 z-30 h-14 w-full max-w-full bg-[#FAF6F0]/90 backdrop-blur-md border-b border-[#E5DBD0]/85 px-4 sm:px-8 flex items-center justify-between gap-4 sm:gap-8">
        <a
          href="#top"
          className="font-serif text-lg sm:text-[1.2rem] text-[#2D2420] whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8A4B4E]/50 rounded"
        >
          Two Months of Us
        </a>

        <nav
          aria-label="Scrapbook sections"
          className="hidden md:flex items-center gap-7 text-sm text-[#675850]"
        >
          <a
            href="#memories"
            className="hover:text-[#2D2420] transition-colors whitespace-nowrap shrink-0 py-1 underline-offset-4 hover:underline"
          >
            Memories
          </a>
          <a
            href="#timeline"
            className="hover:text-[#2D2420] transition-colors whitespace-nowrap shrink-0 py-1 underline-offset-4 hover:underline"
          >
            Timeline
          </a>
          <a
            href="#letter"
            className="hover:text-[#2D2420] transition-colors whitespace-nowrap shrink-0 py-1 underline-offset-4 hover:underline"
          >
            Letter
          </a>
          <a
            href="#letters"
            className="hover:text-[#2D2420] transition-colors whitespace-nowrap shrink-0 py-1 underline-offset-4 hover:underline"
          >
            Envelopes
          </a>
        </nav>

        <a
          href="#letters"
          className="min-h-[36px] px-4 py-1.5 rounded-full bg-[#8A4B4E] hover:bg-[#733D40] text-[#FFFDF9] text-xs font-medium flex items-center whitespace-nowrap shrink-0 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8A4B4E]/50"
        >
          Open When
        </a>
      </header>

      <main id="top" className="flex-1">
        {/* Hero section */}
        <section className="pt-10 pb-14 sm:pt-16 sm:pb-20 px-5 sm:px-8 max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left typographic anchor */}
            <div className="lg:col-span-6 text-center lg:text-left">
              <p className="text-xs sm:text-[13px] tracking-wide text-[#4D6048] mb-3.5">
                October 19, 2026 <span aria-hidden="true" className="mx-1.5">·</span> Ashtami <span aria-hidden="true" className="mx-1.5">·</span> 60 days together
              </p>

              <h1 className="text-[clamp(2.3rem,5.2vw,3.9rem)] leading-[1.08] tracking-[-0.015em] text-[#2D2420] font-medium max-w-xl mx-auto lg:mx-0">
                {ANNIVERSARY_CONFIG.headline}
              </h1>

              <blockquote className="mt-6 text-[15px] sm:text-[17px] leading-[1.75] text-[#463A34] max-w-xl mx-auto lg:mx-0">
                {ANNIVERSARY_CONFIG.quote}
              </blockquote>

              <div className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-4">
                <a
                  href="#memories"
                  className="min-h-[46px] px-6 py-2.5 rounded-full bg-[#8A4B4E] hover:bg-[#733D40] text-[#FFFDF9] text-sm font-medium inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8A4B4E]/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF6F0]"
                >
                  <span>Browse our Polaroids</span>
                  <ArrowDown className="w-4 h-4" aria-hidden="true" />
                </a>

                <a
                  href="#letter"
                  className="min-h-[46px] px-4 py-2.5 text-sm font-medium text-[#4D6048] hover:text-[#2D2420] underline underline-offset-4 decoration-[#B4C3AE] transition-colors inline-flex items-center whitespace-nowrap shrink-0"
                >
                  Read my letter
                </a>
              </div>
            </div>

            {/* Right layered Polaroid hero keepsake with both personal photos clearly visible */}
            <div className="lg:col-span-6 flex items-center justify-center lg:justify-end pt-4 pb-6 lg:py-4">
              <div className="relative w-full max-w-[490px] aspect-[16/13] sm:aspect-[16/12]">
                {/* Upper-right tucked Polaroid (Eyes photo, rotated upright -90deg) */}
                <button
                  type="button"
                  onClick={() => setSelectedMemoryId(heroSecondaryPhoto.id)}
                  style={{ transform: `rotate(${heroSecondaryPhoto.tiltDeg}deg)` }}
                  className="polaroid-card absolute top-0 right-0 z-10 w-[56%] sm:w-[58%] text-left p-2.5 sm:p-3 pb-6 sm:pb-7 rounded-[4px] border border-[#EDE5DA] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8A4B4E]/60 focus-visible:ring-offset-4 focus-visible:ring-offset-[#FAF6F0]"
                  aria-label={`View featured memory: ${heroSecondaryPhoto.title}`}
                >
                  <span
                    aria-hidden="true"
                    className="washi-tape washi-sage absolute -top-3 right-6 w-16 sm:w-20 h-5 rotate-6 z-10"
                  />
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[2px] bg-[#F2EBE1]">
                    <img
                      src={heroSecondaryPhoto.image}
                      alt={heroSecondaryPhoto.alt}
                      referrerPolicy="no-referrer"
                      className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[75%] h-[133.34%] max-w-none object-cover -rotate-90"
                    />
                  </div>
                  <p className="mt-2.5 font-serif italic text-[13px] sm:text-[15px] text-[#2D2420] text-center truncate">
                    {heroSecondaryPhoto.caption}
                  </p>
                </button>

                {/* Lower-left primary Polaroid (Movie date holding hands photo) */}
                <button
                  type="button"
                  onClick={() => setSelectedMemoryId(heroPrimaryPhoto.id)}
                  style={{ transform: `rotate(${heroPrimaryPhoto.tiltDeg}deg)` }}
                  className="polaroid-card absolute bottom-0 left-0 z-20 w-[64%] sm:w-[66%] text-left p-2.5 sm:p-3.5 pb-5 sm:pb-6 rounded-[4px] border border-[#EDE5DA] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8A4B4E]/60 focus-visible:ring-offset-4 focus-visible:ring-offset-[#FAF6F0]"
                  aria-label={`View featured memory: ${heroPrimaryPhoto.title}`}
                >
                  <span
                    aria-hidden="true"
                    className="washi-tape washi-blush absolute -top-3.5 left-8 w-20 sm:w-24 h-6 -rotate-3 z-10"
                  />
                  <div className="aspect-[4/3] w-full overflow-hidden rounded-[2px] bg-[#241C18]">
                    <img
                      src={heroPrimaryPhoto.image}
                      alt={heroPrimaryPhoto.alt}
                      referrerPolicy="no-referrer"
                      style={{ objectPosition: heroPrimaryPhoto.objectPosition }}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <p className="mt-3 font-serif italic text-[13px] sm:text-[15px] text-[#2D2420] text-center">
                    {heroPrimaryPhoto.caption}
                  </p>
                </button>
              </div>
            </div>
          </div>

          {/* Full-width live ticking counter strip below the hero split */}
          <div className="mt-10 sm:mt-14">
            <CounterStrip startDateIso={ANNIVERSARY_CONFIG.startDateIso} />
          </div>
        </section>

        {/* Un-categorized Polaroid Gallery */}
        <PolaroidGallery
          memories={galleryMemories}
          onSelectMemory={(memory) => setSelectedMemoryId(memory.id)}
          onUploadPhoto={handleUploadPhoto}
        />

        {/* Our First Sixty Days Timeline */}
        <TimelineSection milestones={TIMELINE_MILESTONES} />

        {/* Heartfelt Letter */}
        <HeartfeltLetterSection letter={HEARTFELT_LETTER} />

        {/* Three Clickable "Open When" Envelopes */}
        <OpenWhenSection letters={OPEN_WHEN_LETTERS} />
      </main>

      {/* Quiet footer */}
      <footer className="border-t border-[#E5DBD0] py-10 px-5 sm:px-8 text-center">
        <p className="font-serif italic text-[15px] text-[#5C4E47]">
          {ANNIVERSARY_CONFIG.footerText}
        </p>

        <button
          type="button"
          onClick={handleRelock}
          className="mt-3 min-h-[40px] px-3 inline-flex items-center gap-1.5 text-xs text-[#675850] hover:text-[#2D2420] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8A4B4E]/45 rounded-md"
        >
          <Lock className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Lock scrapbook</span>
        </button>
      </footer>

      {/* Lightbox modal for Polaroid notes */}
      <LightboxModal
        memories={allLightboxMemories}
        activeMemory={selectedMemory}
        onClose={() => setSelectedMemoryId(null)}
        onNavigate={(memory) => setSelectedMemoryId(memory.id)}
        onUploadPhoto={handleUploadPhoto}
        onRemovePhoto={handleRemovePhoto}
        editableIds={editableGalleryIds}
      />
    </div>
  );
}
