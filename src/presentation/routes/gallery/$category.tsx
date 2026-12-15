import { createFileRoute, notFound } from '@tanstack/react-router';
import { photos } from '../../../data/photos';
import { getCategoryBySlug } from '../../../data/categories';
import { GalleryPage } from '../../pages/GalleryPage';

export const Route = createFileRoute('/gallery/$category')(
  {
    component: GalleryCategory,
  }
);

function GalleryCategory() {
  const { category: slug } = Route.useParams();
  const category = getCategoryBySlug(slug);

  if (!category) {
    throw notFound();
  }

  const categoryPhotos = photos.filter((p) => p.category === category.slug);

  return (
    <GalleryPage
      title={category.title}
      description={category.description}
      photos={categoryPhotos}
    />
  );
}
