import { useState } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import { X } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import type { GalleryPhoto } from '../../../data/gallery';
import { galleryImageProps } from '../../../libs/gallery/imageSources';
import { formatPhotoDate } from '../../../libs/gallery/validation';
import {
  StyledMasonry, StyledItem, StyledButton, StyledCaption, StyledCaptionTitle,
  StyledCaptionLocation, StyledItemWrapper, StyledLightboxOverlay, StyledLightboxContent,
  StyledLightboxPanel, StyledLightboxImage, StyledLightboxMeta, StyledLightboxTitle,
  StyledLightboxLocation, StyledLightboxClose, StyledPhotoError, StyledMore,
} from './styles';

interface MasonryGalleryProps {
  photos: readonly GalleryPhoto[];
  accountId: string;
}

interface PictureProps {
  photo: GalleryPhoto;
  accountId: string;
  label: string;
}

function Lightbox({ photo, accountId, label }: PictureProps) {
  const { t, i18n } = useTranslation();
  const [failed, setFailed] = useState(false);
  const date = formatPhotoDate(photo.photoDate, i18n.resolvedLanguage === 'en' ? 'en' : 'pt');

  return (
    <>
      <Dialog.Overlay asChild><StyledLightboxOverlay /></Dialog.Overlay>
      <Dialog.Content asChild {...(!photo.description && { 'aria-describedby': undefined })}>
        <StyledLightboxContent>
          <Dialog.Title className="sr-only">{label}</Dialog.Title>
          <StyledLightboxPanel>
            {failed ? (
              <StyledPhotoError type="button" onClick={() => setFailed(false)}>
                {t('gallery.unavailablePhoto')} <span>{t('gallery.retry')}</span>
              </StyledPhotoError>
            ) : (
              <StyledLightboxImage
                {...galleryImageProps(photo, accountId, 'lightbox')}
                alt={label}
                onError={() => setFailed(true)}
                onContextMenu={event => event.preventDefault()}
                draggable={false}
                referrerPolicy="no-referrer"
              />
            )}
            {(photo.title || photo.location || date || photo.description) && (
              <StyledLightboxMeta>
                {photo.title && <StyledLightboxTitle>{photo.title}</StyledLightboxTitle>}
                {photo.location && <StyledLightboxLocation>{photo.location}</StyledLightboxLocation>}
                {date && <time dateTime={photo.photoDate}>{date}</time>}
                {photo.description && <Dialog.Description>{photo.description}</Dialog.Description>}
              </StyledLightboxMeta>
            )}
          </StyledLightboxPanel>
          <Dialog.Close asChild>
            <StyledLightboxClose aria-label={t('gallery.close')}><X size={18} /></StyledLightboxClose>
          </Dialog.Close>
        </StyledLightboxContent>
      </Dialog.Content>
    </>
  );
}

function Tile({ photo, accountId, label }: PictureProps) {
  const { t } = useTranslation();
  const [failed, setFailed] = useState(false);

  return (
    <StyledItem>
      <StyledItemWrapper>
        {failed ? (
          <StyledPhotoError type="button" onClick={() => setFailed(false)}
            style={{ aspectRatio: photo.width / photo.height }}>
            {t('gallery.unavailablePhoto')} <span>{t('gallery.retry')}</span>
          </StyledPhotoError>
        ) : (
          <Dialog.Root>
            <Dialog.Trigger asChild>
              <StyledButton type="button" aria-label={t('gallery.enlarge') + ' — ' + label}>
                <img
                  {...galleryImageProps(photo, accountId, 'thumbnail')}
                  alt={label}
                  loading="lazy"
                  decoding="async"
                  onError={() => setFailed(true)}
                  onContextMenu={event => event.preventDefault()}
                  draggable={false}
                  referrerPolicy="no-referrer"
                />
              </StyledButton>
            </Dialog.Trigger>
            <Dialog.Portal>
              <Lightbox photo={photo} accountId={accountId} label={label} />
            </Dialog.Portal>
          </Dialog.Root>
        )}
        {(photo.title || photo.location) && (
          <StyledCaption>
            {photo.title && <StyledCaptionTitle>{photo.title}</StyledCaptionTitle>}
            {photo.location && <StyledCaptionLocation>{photo.location}</StyledCaptionLocation>}
          </StyledCaption>
        )}
      </StyledItemWrapper>
    </StyledItem>
  );
}

const pageSize = 24;

export function MasonryGallery({ photos, accountId }: MasonryGalleryProps) {
  const { t } = useTranslation();
  const [limit, setLimit] = useState(pageSize);

  return (
    <>
      <StyledMasonry>
        {photos.slice(0, limit).map((photo, index) => (
          <Tile key={photo.id + photo.revision} photo={photo} accountId={accountId}
            label={photo.title ?? photo.description ?? t('gallery.photo', { number: index + 1 })} />
        ))}
      </StyledMasonry>
      {limit < photos.length && (
        <StyledMore type="button" onClick={() => setLimit(n => n + pageSize)}>
          {t('gallery.more')}
        </StyledMore>
      )}
    </>
  );
}
