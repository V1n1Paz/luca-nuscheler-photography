import styled from 'styled-components';

// ── Masonry container ─────────────────────────────────────────────────────────

export const StyledMasonry = styled.div`
  columns: 1;
  column-gap: 1rem;

  @media (min-width: 640px) {
    columns: 2;
    column-gap: 1.25rem;
  }

  @media (min-width: 1024px) {
    columns: 3;
  }
`;

// ── Item ──────────────────────────────────────────────────────────────────────

export const StyledItem = styled.div`
  break-inside: avoid;
  margin-bottom: 1rem;

  @media (min-width: 640px) {
    margin-bottom: 1.25rem;
  }
`;

export const StyledButton = styled.button`
  display: block;
  width: 100%;
  border: none;
  background: none;
  padding: 0;
  cursor: pointer;
  text-align: left;

  img {
    width: 100%;
    height: auto;
    display: block;
    transition: transform 700ms ease, filter 700ms ease;
    user-select: none;
    -webkit-user-drag: none;
  }

  &:hover img,
  &:focus-visible img {
    transform: scale(1.02);
    filter: brightness(1.05);
  }

  &:focus-visible {
    outline: none;
    box-shadow: 0 0 0 2px ${({ theme }) => theme.ring};
  }
`;

// ── Caption ───────────────────────────────────────────────────────────────────

export const StyledCaption = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  gap: 0.75rem;
  margin-top: 0.5rem;
  /* Sempre visível no mobile */
  opacity: 1;
  transition: opacity 500ms ease;

  /* A partir de 640px: visível apenas no hover/focus */
  @media (min-width: 640px) {
    /* handled by parent data-attribute */
  }
`;

export const StyledCaptionTitle = styled.span`
  font-family: ${({ theme }) => theme.fonts.sans};
  font-size: 0.75rem;
  color: ${({ theme }) => theme.foreground};
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

export const StyledCaptionLocation = styled.span`
  font-family: ${({ theme }) => theme.fonts.sans};
  font-size: 0.65rem;
  color: ${({ theme }) => theme.mutedForeground};
  text-transform: uppercase;
  letter-spacing: 0.06em;
  white-space: nowrap;
  flex-shrink: 0;
`;

/** Wrapper do item que controla visibilidade da legenda em telas maiores */
export const StyledItemWrapper = styled.div`
  ${StyledCaption} {
    @media (min-width: 640px) {
      opacity: 0;
    }
  }

  &:hover ${StyledCaption},
  &:focus-within ${StyledCaption} {
    @media (min-width: 640px) {
      opacity: 1;
    }
  }
`;

// ── Lightbox ──────────────────────────────────────────────────────────────────

export const StyledLightboxOverlay = styled.div`
  position: fixed;
  inset: 0;
  z-index: ${({ theme }) => theme.zIndex.modal};
  background: color-mix(in oklab, ${({ theme }) => theme.background} 88%, transparent);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
`;

export const StyledLightboxPanel = styled.div`
  width: calc(100vw - 1.5rem);
  max-width: 64rem;
  padding: 0.5rem;

  @media (min-width: 640px) {
    padding: 1rem;
  }
`;

export const StyledLightboxImage = styled.img`
  display: block;
  width: 100%;
  max-height: 70svh;
  object-fit: contain;
  user-select: none;
  -webkit-user-drag: none;

  @media (min-width: 640px) {
    max-height: 80vh;
  }
`;

export const StyledLightboxMeta = styled.div`
  margin-top: 0.75rem;
  display: flex;
  gap: 0.75rem;
  align-items: baseline;
`;

export const StyledLightboxTitle = styled.span`
  font-family: ${({ theme }) => theme.fonts.serif};
  font-size: 0.875rem;
  color: ${({ theme }) => theme.foreground};
`;

export const StyledLightboxLocation = styled.span`
  font-family: ${({ theme }) => theme.fonts.sans};
  font-size: 0.75rem;
  color: ${({ theme }) => theme.mutedForeground};
  text-transform: uppercase;
  letter-spacing: 0.06em;
`;

export const StyledLightboxClose = styled.button`
  position: fixed;
  top: 1rem;
  right: 1rem;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 2.75rem;
  height: 2.75rem;
  border: none;
  background: color-mix(in oklab, ${({ theme }) => theme.background} 70%, transparent);
  color: ${({ theme }) => theme.foreground};
  cursor: pointer;
  border-radius: 50%;
  backdrop-filter: blur(8px);
  transition: background 300ms ease;

  &:hover {
    background: color-mix(in oklab, ${({ theme }) => theme.background} 90%, transparent);
  }

  &:focus-visible {
    outline: none;
    box-shadow: 0 0 0 2px ${({ theme }) => theme.ring};
  }
`;
