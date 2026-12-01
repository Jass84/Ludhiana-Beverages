import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, RotateCcw, X, ZoomIn, ZoomOut } from 'lucide-react';

export default function LightboxModal({ images = [], index, onClose, onNavigate }) {
  const [zoom, setZoom] = useState(1);
  const isOpen = index !== null && index >= 0 && index < images.length;
  const current = isOpen ? images[index] : null;

  useEffect(() => {
    setZoom(1);
  }, [index]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNavigate((index + 1) % images.length);
      if (e.key === 'ArrowLeft') onNavigate((index - 1 + images.length) % images.length);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, index, images.length, onClose, onNavigate]);

  return (
    <AnimatePresence>
      {isOpen && current && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[100] bg-black/92 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
        >
          {/* Top toolbar */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="absolute top-4 left-4 right-4 flex items-center justify-between z-20"
          >
            <div className="flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/15 rounded-full px-4 py-2 text-white text-xs font-bold tracking-wider">
              <span>{index + 1} / {images.length}</span>
              {(current.mainTitle || current.title) && (
                <>
                  <span className="text-white/30">•</span>
                  <span className="text-white/90 truncate max-w-[200px] sm:max-w-md">
                    {current.mainTitle || current.title}
                  </span>
                </>
              )}
            </div>

            <div className="flex items-center gap-2">
              <div className="hidden sm:flex items-center gap-1 bg-white/10 backdrop-blur-md border border-white/15 rounded-full px-2 py-1 text-white">
                <button
                  type="button"
                  onClick={() => setZoom((z) => Math.max(1, z - 0.5))}
                  className="p-1.5 hover:text-[#F40009] transition-colors cursor-pointer"
                  aria-label="Zoom out"
                >
                  <ZoomOut size={16} />
                </button>
                <span className="text-xs font-bold w-11 text-center">{Math.round(zoom * 100)}%</span>
                <button
                  type="button"
                  onClick={() => setZoom((z) => Math.min(3, z + 0.5))}
                  className="p-1.5 hover:text-[#F40009] transition-colors cursor-pointer"
                  aria-label="Zoom in"
                >
                  <ZoomIn size={16} />
                </button>
                {zoom > 1 && (
                  <button
                    type="button"
                    onClick={() => setZoom(1)}
                    className="p-1.5 hover:text-[#F40009] transition-colors cursor-pointer"
                    aria-label="Reset zoom"
                  >
                    <RotateCcw size={14} />
                  </button>
                )}
              </div>

              <button
                type="button"
                onClick={onClose}
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#F40009] border border-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Close lightbox"
              >
                <X size={18} />
              </button>
            </div>
          </div>

          {/* Nav arrows */}
          {images.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onNavigate((index - 1 + images.length) % images.length);
                }}
                className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white/10 hover:bg-white text-white hover:text-black border border-white/20 flex items-center justify-center transition-all cursor-pointer"
                aria-label="Previous image"
              >
                <ChevronLeft size={22} />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onNavigate((index + 1) % images.length);
                }}
                className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white/10 hover:bg-white text-white hover:text-black border border-white/20 flex items-center justify-center transition-all cursor-pointer"
                aria-label="Next image"
              >
                <ChevronRight size={22} />
              </button>
            </>
          )}

          {/* Image */}
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.94 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
            className="max-w-5xl max-h-[82vh] flex flex-col items-center"
          >
            <img
              src={current.src}
              alt={current.title || current.mainTitle || 'LBPL Gallery'}
              style={{ transform: `scale(${zoom})` }}
              onDoubleClick={() => setZoom((z) => (z > 1 ? 1 : 2))}
              className="max-h-[72vh] w-auto rounded-2xl object-contain shadow-2xl transition-transform duration-300 select-none"
            />
            {current.desc && (
              <p className="mt-4 text-center text-sm text-gray-300 max-w-2xl leading-relaxed">
                {current.desc}
              </p>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
