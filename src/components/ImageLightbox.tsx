import React, { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { LuxuryImage } from './LuxuryImage';

interface ImageLightboxProps {
  images: string[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (nextIndex: number) => void;
  altPrefix?: string;
}

export function ImageLightbox({
  images,
  activeIndex,
  onClose,
  onChangeIndex,
  altPrefix = 'RIMEL',
}: ImageLightboxProps) {
  const isOpen = activeIndex !== null && images.length > 0;

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') {
        onChangeIndex((activeIndex + 1) % images.length);
      }
      if (e.key === 'ArrowLeft') {
        onChangeIndex((activeIndex - 1 + images.length) % images.length);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, activeIndex, images.length, onClose, onChangeIndex]);

  return (
    <AnimatePresence>
      {isOpen && activeIndex !== null && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-[#000000]/95 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={altPrefix}
        >
          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer"
            className="fixed top-5 end-5 z-10 w-11 h-11 flex items-center justify-center bg-[#0B0B0B]/80 border border-[#C9A55A]/40 text-white hover:bg-[#C9A55A] hover:text-black transition-colors"
          >
            <X className="w-5 h-5" strokeWidth={1.5} />
          </button>

          {images.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onChangeIndex((activeIndex - 1 + images.length) % images.length);
                }}
                aria-label="Image précédente"
                className="fixed start-4 sm:start-6 top-1/2 -translate-y-1/2 z-10 w-11 h-11 flex items-center justify-center bg-[#0B0B0B]/80 border border-[#C9A55A]/40 text-white hover:bg-[#C9A55A] hover:text-black transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onChangeIndex((activeIndex + 1) % images.length);
                }}
                aria-label="Image suivante"
                className="fixed end-4 sm:end-6 top-1/2 -translate-y-1/2 z-10 w-11 h-11 flex items-center justify-center bg-[#0B0B0B]/80 border border-[#C9A55A]/40 text-white hover:bg-[#C9A55A] hover:text-black transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}

          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full h-full max-w-[1200px] max-h-[85vh] flex items-center justify-center"
          >
            <LuxuryImage
              src={images[activeIndex]}
              alt={`${altPrefix} — ${activeIndex + 1}`}
              mode="product"
              className="w-full h-full object-contain"
            />
          </div>

          {images.length > 1 && (
            <div className="fixed bottom-5 left-1/2 -translate-x-1/2 flex items-center gap-2">
              {images.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onChangeIndex(idx);
                  }}
                  aria-label={`Image ${idx + 1}`}
                  className={`h-1.5 transition-all ${
                    idx === activeIndex ? 'w-8 bg-[#C9A55A]' : 'w-3 bg-white/30 hover:bg-white/60'
                  }`}
                />
              ))}
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
