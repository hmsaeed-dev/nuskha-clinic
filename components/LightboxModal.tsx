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
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('keydown', handleEsc);
      document.body.style.overflow = previousOverflow;
    };
  }, [image, onClose]);

  return (
    <AnimatePresence>
      {image && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={image.title}
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4"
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
            className="relative max-w-6xl w-full max-h-[calc(100dvh-env(safe-area-inset-top)-env(safe-area-inset-bottom))] bg-surface rounded-xl overflow-hidden shadow-2xl"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close image preview"
              className="absolute top-[max(0.5rem,env(safe-area-inset-top))] right-2 z-10 w-11 h-11 inline-flex items-center justify-center rounded-full bg-ink-surface/90 text-text-on-dark active:bg-primary-hover hover:bg-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-surface-tint-terracotta"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
            <div className="max-h-[calc(100dvh-env(safe-area-inset-top)-env(safe-area-inset-bottom))] overflow-auto flex items-center">
              <ShowroomImage
                src={image.src}
                alt={image.alt}
                width={1400}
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
