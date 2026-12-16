import { createFileRoute, notFound } from '@tanstack/react-router';
import { getCategoryBySlug } from '../../../data/categories';
import { GalleryPage } from '../../pages/GalleryPage';

export const Route = createFileRoute('/gallery/$category')({
  component: function GalleryCategory() {
    const { category: slug } = Route.useParams();
    const category = getCategoryBySlug(slug);
    if (!category) throw notFound();

    return (
      <GalleryPage
        title={category.title}
        description={category.description}
        category={category.slug}
      />
    );
  },
});
