import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

export default function ImageLightbox({ images = [], activeIndex = 0, isOpen, onClose, onChangeIndex }) {
  useEffect(() => {
    if (!isOpen) return;

    function handleKeyDown(e) {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight' && images.length > 1) {
        onChangeIndex((activeIndex + 1) % images.length);
      }
      if (e.key === 'ArrowLeft' && images.length > 1) {
        onChangeIndex((activeIndex - 1 + images.length) % images.length);
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, activeIndex, images.length, onClose, onChangeIndex]);

  const current = images[activeIndex];

  return (
    <AnimatePresence>
      {isOpen && current && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/92 p-4 backdrop-blur-md"
        >
          <motion.div
            initial={{ scale: 0.94, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.94, opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[90vh] w-full max-w-5xl flex-col items-center"
          >
            {/* Top Bar */}
            <div className="mb-3 flex w-full items-center justify-between gap-4 text-white">
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold">
                  {current.title || 'ADOLF Solutions Engineering View'}
                </p>
                {current.caption && (
                  <p className="truncate text-xs text-slate-400">{current.caption}</p>
                )}
              </div>
              <div className="flex items-center gap-3 shrink-0">
                {images.length > 1 && (
                  <span className="font-mono text-xs text-slate-300">
                    {activeIndex + 1} / {images.length}
                  </span>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close lightbox"
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-700 bg-navy-800 text-white hover:border-pcb-gold hover:text-pcb-gold transition"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            {/* Image Container */}
            <div className="relative flex w-full items-center justify-center overflow-hidden rounded-xl border border-slate-800 bg-navy-900">
              <img
                src={current.url || current.imageUrl}
                alt={current.title || current.caption || 'ADOLF Control Card'}
                className="max-h-[75vh] w-auto max-w-full object-contain"
              />

              {images.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => onChangeIndex((activeIndex - 1 + images.length) % images.length)}
                    aria-label="Previous image"
                    className="absolute left-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full border border-slate-700 bg-navy-950/80 text-white hover:border-pcb-gold hover:text-pcb-gold transition"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onChangeIndex((activeIndex + 1) % images.length)}
                    aria-label="Next image"
                    className="absolute right-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full border border-slate-700 bg-navy-950/80 text-white hover:border-pcb-gold hover:text-pcb-gold transition"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
