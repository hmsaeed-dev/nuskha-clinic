'use client';

import { useCallback, useState } from 'react';
import { Header } from './Header';
import { HeroSection } from './HeroSection';
import { ProblemMatrix } from './ProblemMatrix';
import { ProductShowroom } from './ProductShowroom';
import { KeyboardDeck } from './KeyboardDeck';
import { ArchitectureSection } from './ArchitectureSection';
import { RoadmapSection } from './RoadmapSection';
import { DownloadFaqSection } from './DownloadFaqSection';
import { Footer } from './Footer';
import { DownloadModal } from './DownloadModal';
import { LightboxModal } from './LightboxModal';

export function NuskhaShowroomClient() {
  const [downloadOpen, setDownloadOpen] = useState(false);
  const [previewImage, setPreviewImage] = useState<{
    src: string;
    alt: string;
    title: string;
  } | null>(null);

  const handleOpenDownload = useCallback(() => setDownloadOpen(true), []);
  const handleCloseDownload = useCallback(() => setDownloadOpen(false), []);

  const handlePreviewImage = useCallback((src: string, alt: string, title: string) => {
    setPreviewImage({ src, alt, title });
  }, []);
  const handleClosePreview = useCallback(() => setPreviewImage(null), []);

  const handleRunBackup = useCallback(() => {
    const el = document.getElementById('architecture');
    if (el && window.scrollY < el.offsetTop - window.innerHeight) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      <Header onDownloadClick={handleOpenDownload} />

      <main className="flex-1">
        <HeroSection
          onDownloadClick={handleOpenDownload}
          onPreviewImage={handlePreviewImage}
        />
        <ProblemMatrix />
        <ProductShowroom onPreviewImage={handlePreviewImage} />
        <KeyboardDeck
          onBackupShortcut={handleRunBackup}
          modalOpen={downloadOpen || previewImage !== null}
        />
        <ArchitectureSection />
        <RoadmapSection />
        <DownloadFaqSection onDownloadClick={handleOpenDownload} />
      </main>

      <Footer />

      <DownloadModal open={downloadOpen} onClose={handleCloseDownload} />
      <LightboxModal image={previewImage} onClose={handleClosePreview} />
    </div>
  );
}
