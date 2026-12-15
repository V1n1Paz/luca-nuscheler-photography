import { useState } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import { X } from 'lucide-react';
import { type Photo } from '../../../data/photos';
import {
  StyledMasonry,
  StyledItem,
  StyledButton,
  StyledCaption,
  StyledCaptionTitle,
  StyledCaptionLocation,
  StyledItemWrapper,
  StyledLightboxOverlay,
  StyledLightboxPanel,
  StyledLightboxImage,
  StyledLightboxMeta,
  StyledLightboxTitle,
  StyledLightboxLocation,
  StyledLightboxClose,
} from './styles';

interface MasonryGalleryProps {
  photos: Photo[];
}

export function MasonryGallery({ photos }: MasonryGalleryProps) {
  const [activePhoto, setActivePhoto] = useState<Photo | null>(null);

  return (
    <>
      <StyledMasonry>
        {photos.map((photo) => (
          <StyledItem key={photo.id}>
            <StyledItemWrapper>
              <StyledButton
                type="button"
                onClick={() => setActivePhoto(photo)}
                aria-label={`Ver ${photo.title} em tamanho maior`}
              >
                <img
                  src={photo.src}
                  alt={photo.title}
                  width={photo.width}
                  height={photo.height}
                  loading="lazy"
                  onContextMenu={(e) => e.preventDefault()}
                  draggable={false}
                />
              </StyledButton>
              <StyledCaption>
                <StyledCaptionTitle>{photo.title}</StyledCaptionTitle>
                <StyledCaptionLocation>{photo.location}</StyledCaptionLocation>
              </StyledCaption>
            </StyledItemWrapper>
          </StyledItem>
        ))}
      </StyledMasonry>

      {/* ── Lightbox ─────────────────────────────────────────────────────── */}
      <Dialog.Root
        open={activePhoto !== null}
        onOpenChange={(open) => {
          if (!open) setActivePhoto(null);
        }}
      >
        <Dialog.Portal>
          <Dialog.Overlay asChild>
            <StyledLightboxOverlay />
          </Dialog.Overlay>
          <Dialog.Content asChild>
            <div
              style={{
                position: 'fixed',
                inset: 0,
                zIndex: 'var(--z-modal, 500)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              {activePhoto && (
                <>
                  {/* Título acessível visualmente oculto */}
                  <Dialog.Title className="sr-only">
                    {activePhoto.title}
                  </Dialog.Title>

                  <StyledLightboxPanel>
                    <StyledLightboxImage
                      src={activePhoto.src}
                      alt={activePhoto.title}
                      width={activePhoto.width}
                      height={activePhoto.height}
                      onContextMenu={(e) => e.preventDefault()}
                      draggable={false}
                    />
                    <StyledLightboxMeta>
                      <StyledLightboxTitle>{activePhoto.title}</StyledLightboxTitle>
                      <StyledLightboxLocation>{activePhoto.location}</StyledLightboxLocation>
                    </StyledLightboxMeta>
                  </StyledLightboxPanel>

                  <Dialog.Close asChild>
                    <StyledLightboxClose aria-label="Fechar">
                      <X size={18} />
                    </StyledLightboxClose>
                  </Dialog.Close>
                </>
              )}
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </>
  );
}
