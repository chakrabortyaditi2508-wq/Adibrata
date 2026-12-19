import { ChangeEvent, useRef, useState } from 'react';
import { ImagePlus } from 'lucide-react';
import { MemoryItem } from '../types';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';

interface PolaroidGalleryProps {
  memories: MemoryItem[];
  onSelectMemory: (memory: MemoryItem) => void;
  onUploadPhoto: (memoryId: string, file: File) => void;
}

function PolaroidCard({
  memory,
  onSelect,
  onUpload,
}: {
  memory: MemoryItem;
  onSelect: () => void;
  onUpload: (file: File) => void;
}) {
  const [imgFailed, setImgFailed] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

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

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setImgFailed(false);
      onUpload(file);
    }
    // Reset so picking the same image twice still fires onChange
    event.target.value = '';
  };

  const handlePhotoAreaClick = () => {
    if (hasPhoto) {
      onSelect();
    } else {
      fileInputRef.current?.click();
    }
  };

  return (
    <div
      style={{ transform: `rotate(${memory.tiltDeg}deg)` }}
      className="polaroid-card group relative w-full text-left p-3 sm:p-3.5 pb-6 sm:pb-7 rounded-[4px] border border-[#EDE5DA]"
    >
      {/* Hidden gallery file picker */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="hidden"
        aria-label={`Choose photo for ${memory.title}`}
      />

      {/* Translucent washi tape strip */}
      <span
        aria-hidden="true"
        className={`washi-tape ${tapeColorClass} ${tapePosClass} pointer-events-none absolute -top-3.5 w-20 sm:w-24 h-6 z-10`}
      />

      {/* Photo container (4:3 aspect) */}
      <button
        type="button"
        onClick={handlePhotoAreaClick}
        className="relative block aspect-[4/3] w-full overflow-hidden bg-[#F2EBE1] rounded-[2px] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8A4B4E]/60 focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFFDF9]"
        aria-label={
          hasPhoto
            ? `Open memory: ${memory.title} from ${memory.date}`
            : `Add a photo from your gallery for ${memory.title}`
        }
      >
        {!hasPhoto ? (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#F6E6E5]/85 via-[#FAF6F0] to-[#EDF1EA]/85 border border-dashed border-[#D8CBBF] rounded-[2px] transition-colors duration-200 group-hover:from-[#F2DCD9] group-hover:to-[#E2EAD9] group-hover:border-[#B9A497]">
            <ImagePlus
              className="w-9 h-9 text-[#8A4B4E]/65 transition-transform duration-200 group-hover:scale-110 group-hover:text-[#8A4B4E]"
              strokeWidth={1.5}
              aria-hidden="true"
            />
          </div>
        ) : (
          <img
            src={memory.image}
            alt={memory.alt}
            referrerPolicy="no-referrer"
            loading="lazy"
            onError={() => setImgFailed(true)}
            className="w-full h-full object-cover scale-[1.03] transition-transform duration-500 ease-out group-hover:scale-[1.07]"
          />
        )}
      </button>

      {/* Polaroid caption chin (click to read the note) */}
      <button
        type="button"
        onClick={onSelect}
        className="block w-full text-left pt-4 px-1 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8A4B4E]/50 rounded"
        aria-label={`Read note for ${memory.title}`}
      >
        <p className="font-serif italic text-[17px] leading-snug text-[#2D2420]">
          {memory.caption}
        </p>
        {memory.date && (
          <p className="mt-1.5 text-xs text-[#675850]">{memory.date}</p>
        )}
      </button>
    </div>
  );
}

export function PolaroidGallery({
  memories,
  onSelectMemory,
  onUploadPhoto,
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
              onUpload={(file) => onUploadPhoto(memory.id, file)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
