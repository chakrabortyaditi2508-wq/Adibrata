import { useState } from 'react';
import { MemoryItem } from '../types';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';

interface PolaroidGalleryProps {
  memories: MemoryItem[];
  onSelectMemory: (memory: MemoryItem) => void;
}

function PolaroidCard({
  memory,
  onSelect,
}: {
  memory: MemoryItem;
  onSelect: () => void;
}) {
  const [imgFailed, setImgFailed] = useState(false);
  const hasPhoto = Boolean(memory.image) && !imgFailed;

  const tapeColorClass =
    memory.tapeStyle === 'sage'
      ? 'washi-sage'
      : memory.tapeStyle === 'cream'
      ? 'washi-cream'
      : 'washi-blush';

  const tapePosClass =
    memory.tapePosition === 'left'
      ? 'left-6 -rotate-6'
      : memory.tapePosition === 'right'
      ? 'right-6 rotate-6'
      : 'left-1/2 -translate-x-1/2 rotate-1';

  return (
    <button
      type="button"
      onClick={onSelect}
      style={{ transform: `rotate(${memory.tiltDeg}deg)` }}
      className="polaroid-card group relative w-full text-left p-3 sm:p-3.5 pb-6 sm:pb-7 rounded-[4px] border border-[#EDE5DA] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8A4B4E]/60 focus-visible:ring-offset-4 focus-visible:ring-offset-[#FAF6F0]"
      aria-label={`Open memory: ${memory.title}`}
    >
      {/* Translucent washi tape strip */}
      <span
        aria-hidden="true"
        className={`washi-tape ${tapeColorClass} ${tapePosClass} pointer-events-none absolute -top-3.5 w-20 sm:w-24 h-6 z-10`}
      />

      {/* Photo container (4:3 aspect) */}
      <div className="relative block aspect-[4/3] w-full overflow-hidden bg-[#F2EBE1] rounded-[2px]">
        {!hasPhoto ? (
          <div className="w-full h-full bg-gradient-to-br from-[#F6E6E5]/85 via-[#FAF6F0] to-[#EDF1EA]/85 rounded-[2px]" />
        ) : (
          <img
            src={memory.image}
            alt={memory.alt}
            referrerPolicy="no-referrer"
            loading="lazy"
            onError={() => setImgFailed(true)}
            style={memory.objectPosition ? { objectPosition: memory.objectPosition } : undefined}
            className={`w-full h-full ${
              memory.fit === 'contain'
                ? 'object-contain bg-[#EFE8DE]'
                : 'object-cover scale-[1.03] transition-transform duration-500 ease-out group-hover:scale-[1.07]'
            }`}
          />
        )}
      </div>

      {/* Polaroid caption chin */}
      <div className="block w-full text-left pt-4 px-1">
        <p className="font-serif italic text-[17px] leading-snug text-[#2D2420]">
          {memory.caption}
        </p>
        {memory.date && (
          <p className="mt-1.5 text-xs text-[#675850]">{memory.date}</p>
        )}
      </div>
    </button>
  );
}

export function PolaroidGallery({
  memories,
  onSelectMemory,
}: PolaroidGalleryProps) {
  const { ref, isVisible } = useRevealOnScroll(0.08);

  return (
    <section
      id="memories"
      aria-labelledby="memories-heading"
      className="py-16 sm:py-24 px-5 sm:px-8 max-w-6xl mx-auto"
    >
      <div
        ref={ref}
        className={`reveal ${isVisible ? 'is-visible' : ''}`}
      >
        <div className="text-center max-w-xl mx-auto mb-14">
          <p className="text-xs tracking-wide text-[#4D6048] mb-2">
            Snapshot album
          </p>
          <h2
            id="memories-heading"
            className="text-3xl sm:text-4xl text-[#2D2420] leading-[1.15]"
          >
            Favorite Polaroids so far
          </h2>
        </div>

        {/* Un-categorized Polaroid grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12 pt-3">
          {memories.map((memory) => (
            <PolaroidCard
              key={memory.id}
              memory={memory}
              onSelect={() => onSelectMemory(memory)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
