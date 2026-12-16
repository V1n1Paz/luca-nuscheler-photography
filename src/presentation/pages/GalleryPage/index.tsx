import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import type { GalleryCatalog } from '../../../data/gallery';
import type { CategorySlug } from '../../../data/photos';
import { filterGalleryPhotos } from '../../../libs/gallery/filters';
import { isGalleryAccount } from '../../../libs/gallery/imageSources';
import { createGalleryLoader } from '../../../libs/gallery/loader';
import { MasonryGallery } from '../../components/MasonryGallery';
import {
  StyledSection,
  StyledHeading,
  StyledTitle,
  StyledDescription,
  StyledGalleryArea,
  StyledNotice,
} from './styles';

const accountId = import.meta.env.VITE_IMAGEKIT_ID?.trim();
const loader = createGalleryLoader(import.meta.env.BASE_URL + 'gallery.json');

interface GalleryPageProps {
  title: string;
  description: string;
  category?: CategorySlug;
}

function GalleryContent({ category }: Pick<GalleryPageProps, 'category'>) {
  const { t } = useTranslation();
  const [catalog, setCatalog] = useState<GalleryCatalog | null | undefined>(loader.current);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (!isGalleryAccount(accountId)) return;
    let active = true;
    loader.load().then(
      data => { if (active) setCatalog(data); },
      () => { if (active) setCatalog(null); },
    );
    return () => { active = false; };
  }, [attempt]);

  if (!isGalleryAccount(accountId)) {
    return <StyledNotice role="alert">{t('gallery.unavailable')}</StyledNotice>;
  }
  if (catalog === undefined) {
    return <StyledNotice role="status">{t('gallery.loading')}</StyledNotice>;
  }
  if (catalog === null) {
    return (
      <StyledNotice role="alert">
        <p>{t('gallery.unavailable')}</p>
        <button type="button" onClick={() => {
          setCatalog(undefined);
          setAttempt(n => n + 1);
        }}>{t('gallery.retry')}</button>
      </StyledNotice>
    );
  }
  const photos = filterGalleryPhotos(catalog.photos, category);
  if (!photos.length) {
    return (
      <StyledNotice role="status">
        {t(category ? 'gallery.emptyCategory' : 'gallery.empty')}
      </StyledNotice>
    );
  }
  return <MasonryGallery photos={photos} accountId={accountId} />;
}

export function GalleryPage({ title, description, category }: GalleryPageProps) {
  return (
    <StyledSection>
      <StyledHeading>
        <StyledTitle>{title}</StyledTitle>
        <StyledDescription>{description}</StyledDescription>
      </StyledHeading>

      <StyledGalleryArea>
        <GalleryContent key={category ?? 'all'} category={category} />
      </StyledGalleryArea>
    </StyledSection>
  );
}
