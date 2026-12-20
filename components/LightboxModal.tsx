'use client';

import { useEffect } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { X } from 'lucide-react';
import { ShowroomImage } from './ShowroomImage';

interface LightboxModalProps {
  image: { src: string; alt: string; title: string } | null;
  onClose: () => void;
}

export function LightboxModal({ image, onClose }: LightboxModalProps) {
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (!image) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleEsc);
    return () => document.removeEventListener('keydown', handleEsc);
  }, [image, onClose]);

  return (
    <AnimatePresence>
      {image && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={image.title}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={onClose}
            className="absolute inset-0 bg-ink-surface/85"
          />

          <motion.div
            initial={prefersReduced ? false : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.2, ease: [0.2, 0, 0, 1] }}
            className="relative max-w-6xl w-full bg-surface rounded-xl overflow-hidden shadow-2xl border border-border"
          >
            <div className="px-5 py-3.5 border-b border-border flex items-center justify-between gap-4 bg-bg-app">
              <div className="min-w-0">
                <h3 className="font-title text-title-md text-text-primary truncate">
                  {image.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close preview"
                className="inline-flex items-center justify-center w-9 h-9 rounded-full text-text-secondary hover:text-text-primary hover:bg-surface transition-colors cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-focus"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="bg-ink-surface/5 p-2 sm:p-4 max-h-[82vh] overflow-auto">
              <ShowroomImage
                src={image.src}
                alt={image.alt}
                width={1600}
                height={1000}
                fallbackLabel={image.title}
                className="w-full h-auto rounded-lg block"
              />
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
