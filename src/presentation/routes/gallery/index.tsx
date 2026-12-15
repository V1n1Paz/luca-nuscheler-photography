import { createFileRoute } from '@tanstack/react-router';
import { photos } from '../../../data/photos';
import { GalleryPage } from '../../pages/GalleryPage';

export const Route = createFileRoute('/gallery/')(
  {
    component: Gallery,
  }
);

function Gallery() {
  return (
    <GalleryPage
      title="Galeria"
      description="Um arquivo completo de fotografias de natureza e vida selvagem — aves, mamíferos, paisagens, flora, macro e imagens aéreas da América do Sul."
      photos={photos}
    />
  );
}
