'use client';

import { X } from 'lucide-react';
import { Dialog } from './Dialog';
import { ShowroomImage } from './ShowroomImage';

interface LightboxModalProps {
  image: { src: string; alt: string; title: string } | null;
  onClose: () => void;
}

export function LightboxModal({ image, onClose }: LightboxModalProps) {
  return (
    <Dialog
      open={image !== null}
      onClose={onClose}
      label={image?.title ?? 'Screenshot'}
      className="w-full max-w-6xl rounded-xl"
    >
      {image && (
        <>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close screenshot"
            className="absolute top-2 right-2 z-10 w-11 h-11 inline-flex items-center justify-center rounded-full bg-ink-surface/90 text-text-on-dark hover:bg-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-surface-tint-terracotta cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
          {/* On a phone the screenshot keeps a readable size and scrolls sideways. */}
          <div className="overflow-auto">
            <ShowroomImage
              src={image.src}
              alt={image.alt}
              width={1920}
              height={1200}
              sizes="(min-width: 1152px) 1152px, (min-width: 768px) 100vw, 768px"
              fallbackLabel={image.title}
              className="w-full min-w-3xl h-auto block"
            />
          </div>
        </>
      )}
    </Dialog>
  );
}
