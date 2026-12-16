import { createFileRoute } from '@tanstack/react-router';
import { GalleryPage } from '../../pages/GalleryPage';

export const Route = createFileRoute('/gallery/')({
  component: () => (
    <GalleryPage
      title="Galeria"
      description="Um arquivo completo de fotografias de natureza e vida selvagem — aves, mamíferos, paisagens, flora, macro e imagens aéreas da América do Sul."
    />
  ),
});
