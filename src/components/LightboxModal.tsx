import { ChangeEvent, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ChevronLeft, ChevronRight, ImagePlus, Trash2, X } from 'lucide-react';
import { MemoryItem } from '../types';

interface LightboxModalProps {
  memories: MemoryItem[];
  activeMemory: MemoryItem | null;
  onClose: () => void;
  onNavigate: (memory: MemoryItem) => void;
  onUploadPhoto?: (memoryId: string, file: File) => void;
  onRemovePhoto?: (memoryId: string) => void;
  editableIds?: Set<string>;
}

export function LightboxModal({
  memories,
  activeMemory,
  onClose,
  onNavigate,
  onUploadPhoto,
  onRemovePhoto,
  editableIds,
}: LightboxModalProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    setImgFailed(false);
  }, [activeMemory?.id, activeMemory?.image]);

  useEffect(() => {
    if (!activeMemory) return;

    const currentIndex = memories.findIndex((m) => m.id === activeMemory.id);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight' && memories.length > 1) {
        const next = memories[(currentIndex + 1) % memories.length];
        onNavigate(next);
      } else if (event.key === 'ArrowLeft' && memories.length > 1) {
        const prev = memories[(currentIndex - 1 + memories.length) % memories.length];
        onNavigate(prev);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeMemory, memories, onClose, onNavigate]);

  if (!activeMemory) return null;

  const currentIndex = memories.findIndex((m) => m.id === activeMemory.id);
  const isEditable = Boolean(editableIds?.has(activeMemory.id) && onUploadPhoto);
  const hasPhoto = Boolean(activeMemory.image) && !imgFailed;

  const goPrev = () => {
    if (memories.length < 2) return;
    onNavigate(memories[(currentIndex - 1 + memories.length) % memories.length]);
  };
  const goNext = () => {
    if (memories.length < 2) return;
    onNavigate(memories[(currentIndex + 1) % memories.length]);
  };

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file && onUploadPhoto) {
      setImgFailed(false);
      onUploadPhoto(activeMemory.id, file);
    }
    event.target.value = '';
  };

  if (typeof document === 'undefined') return null;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
    >
      <div
        aria-hidden="true"
        className="fixed inset-0 z-40 bg-[#241C18]/65 backdrop-blur-sm"
        onClick={onClose}
      />
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative z-50 w-full max-w-4xl max-h-[90vh] overflow-y-auto overscroll-contain bg-[#FAF6F0] rounded-2xl border border-[#DFD3C6] shadow-[0_32px_90px_-20px_rgba(20,14,11,0.55)]"
      >
        {isEditable && (
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="hidden"
            aria-label={`Choose photo for ${activeMemory.title}`}
          />
        )}

        {/* Close button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close memory viewer"
          className="absolute top-3.5 right-3.5 z-20 w-11 h-11 rounded-full bg-[#FFFDF9]/92 text-[#2D2420] border border-[#E5DBD0] flex items-center justify-center hover:bg-[#F6E6E5] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8A4B4E]/60"
        >
          <X className="w-5 h-5" aria-hidden="true" />
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          {/* Left: full Polaroid photo */}
          <div className="lg:col-span-7 bg-[#F5EFE7] p-4 sm:p-6 flex flex-col items-center justify-center gap-3">
            <div className="relative w-full aspect-[4/3] overflow-hidden rounded-lg bg-[#EAE0D5] shadow-sm">
              {!hasPhoto ? (
                <button
                  type="button"
                  onClick={() => isEditable && fileInputRef.current?.click()}
                  className={`w-full h-full flex items-center justify-center bg-gradient-to-br from-[#F6E6E5]/85 via-[#FAF6F0] to-[#EDF1EA]/85 border border-dashed border-[#D8CBBF] rounded-lg ${
                    isEditable ? 'cursor-pointer hover:from-[#F2DCD9] hover:to-[#E2EAD9] transition-colors' : ''
                  }`}
                  aria-label="Add photo from gallery"
                >
                  <ImagePlus className="w-10 h-10 text-[#8A4B4E]/65" strokeWidth={1.5} aria-hidden="true" />
                </button>
              ) : activeMemory.imageRotate === -90 ? (
                <img
                  src={activeMemory.image}
                  alt={activeMemory.alt}
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[75%] h-[133.34%] max-w-none object-cover -rotate-90"
                />
              ) : (
                <img
                  src={activeMemory.image}
                  alt={activeMemory.alt}
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  style={activeMemory.objectPosition ? { objectPosition: activeMemory.objectPosition } : undefined}
                  className={`w-full h-full ${
                    activeMemory.fit === 'contain'
                      ? 'object-contain bg-[#EFE8DE]'
                      : 'object-cover scale-[1.03]'
                  }`}
                />
              )}
            </div>

            {isEditable && (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="min-h-[40px] px-4 py-1.5 rounded-full bg-[#FFFDF9] border border-[#D8CBBF] text-xs font-medium text-[#2D2420] hover:bg-[#EDF1EA] inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <ImagePlus className="w-3.5 h-3.5 text-[#8A4B4E]" aria-hidden="true" />
                  <span>{hasPhoto ? 'Change photo' : 'Choose from gallery'}</span>
                </button>

                {hasPhoto && onRemovePhoto && (
                  <button
                    type="button"
                    onClick={() => onRemovePhoto(activeMemory.id)}
                    className="min-h-[40px] px-3.5 py-1.5 rounded-full bg-[#FFFDF9] border border-[#E5DBD0] text-xs font-medium text-[#675850] hover:text-[#8A4B4E] hover:bg-[#F6E6E5] inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                    aria-label="Remove photo"
                  >
                    <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Remove</span>
                  </button>
                )}
              </div>
            )}
          </div>

          {/* Right: date, title, and longer heartfelt note */}
          <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between">
            <div className="pr-10 lg:pr-8">
              {(activeMemory.date || activeMemory.location) && (
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#675850] mb-3">
                  {activeMemory.date && <span>{activeMemory.date}</span>}
                  {activeMemory.date && activeMemory.location && (
                    <span aria-hidden="true">·</span>
                  )}
                  {activeMemory.location && <span>{activeMemory.location}</span>}
                </div>
              )}

              <h3
                id="lightbox-title"
                className="font-serif text-2xl sm:text-[1.75rem] leading-tight text-[#2D2420] mb-2"
              >
                {activeMemory.title}
              </h3>

              <p className="font-serif italic text-[15px] text-[#8A4B4E] mb-5">
                {activeMemory.caption}
              </p>

              <p className="text-[15px] leading-[1.72] text-[#3F332E]">
                {activeMemory.note}
              </p>
            </div>

            {/* Navigation controls */}
            {memories.length > 1 && (
              <div className="mt-8 pt-5 border-t border-[#EFE7DC] flex items-center justify-between">
                <span className="text-xs text-[#675850] tabular-nums">
                  {currentIndex + 1} of {memories.length}
                </span>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={goPrev}
                    aria-label="Previous memory"
                    className="min-h-[44px] min-w-[44px] rounded-full border border-[#E5DBD0] bg-[#FAF6F0] text-[#2D2420] flex items-center justify-center hover:bg-[#EDF1EA] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8A4B4E]/50"
                  >
                    <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={goNext}
                    aria-label="Next memory"
                    className="min-h-[44px] min-w-[44px] rounded-full border border-[#E5DBD0] bg-[#FAF6F0] text-[#2D2420] flex items-center justify-center hover:bg-[#EDF1EA] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8A4B4E]/50"
                  >
                    <ChevronRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
