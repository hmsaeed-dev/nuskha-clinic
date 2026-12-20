'use client';

import { useEffect } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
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
          className="fixed inset-0 z-50 flex items-center justify-center"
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
            className="relative max-w-6xl w-full bg-surface rounded-xl overflow-hidden shadow-2xl"
          >
            <div className="max-h-[82vh] overflow-hidden">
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
