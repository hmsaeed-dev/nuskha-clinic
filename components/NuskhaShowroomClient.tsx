'use client';

import { useCallback, useState } from 'react';
import { Header } from './Header';
import { HeroSection } from './HeroSection';
import { ProblemMatrix } from './ProblemMatrix';
import { ProductShowroom } from './ProductShowroom';
import { MedicinesSection } from './MedicinesSection';
import { KeyboardDeck } from './KeyboardDeck';
import { ArchitectureSection } from './ArchitectureSection';
import { RoadmapSection } from './RoadmapSection';
import { DownloadFaqSection } from './DownloadFaqSection';
import { Footer } from './Footer';
import { ReleaseDialog } from './ReleaseDialog';
import { LightboxModal } from './LightboxModal';

export function NuskhaShowroomClient() {
  const [releaseOpen, setReleaseOpen] = useState(false);
  const [previewImage, setPreviewImage] = useState<{
    src: string;
    alt: string;
    title: string;
  } | null>(null);

  const handleOpenRelease = useCallback(() => setReleaseOpen(true), []);
  const handleCloseRelease = useCallback(() => setReleaseOpen(false), []);

  const handlePreviewImage = useCallback((src: string, alt: string, title: string) => {
    setPreviewImage({ src, alt, title });
  }, []);
  const handleClosePreview = useCallback(() => setPreviewImage(null), []);

  return (
    <div className="min-h-screen flex flex-col">
      <Header onReleaseClick={handleOpenRelease} />

      <main className="flex-1">
        <HeroSection
          onReleaseClick={handleOpenRelease}
          onPreviewImage={handlePreviewImage}
        />
        <ProblemMatrix />
        <ProductShowroom onPreviewImage={handlePreviewImage} />
        <MedicinesSection />
        <KeyboardDeck modalOpen={releaseOpen || previewImage !== null} />
        <ArchitectureSection />
        <RoadmapSection />
        <DownloadFaqSection onReleaseClick={handleOpenRelease} />
      </main>

      <Footer />

      <ReleaseDialog open={releaseOpen} onClose={handleCloseRelease} />
      <LightboxModal image={previewImage} onClose={handleClosePreview} />
    </div>
  );
}
