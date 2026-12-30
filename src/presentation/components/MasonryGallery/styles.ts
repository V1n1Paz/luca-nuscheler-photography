import styled from 'styled-components';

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
    background: ${({ theme }) => theme.muted};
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

  @media (prefers-reduced-motion: reduce) {
    img { transition: none; }
    &:hover img, &:focus-visible img { transform: none; }
  }
`;

export const StyledCaption = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 0.75rem;
  margin-top: 0.5rem;
  opacity: 1;
  transition: opacity 500ms ease;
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
  overflow: hidden;
  text-overflow: ellipsis;
  &:not(:only-child) { max-width: 55%; flex-shrink: 0; }
`;

export const StyledItemWrapper = styled.div`
  ${StyledCaption} {
    @media (min-width: 640px) and (hover: hover) {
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

export const StyledLightboxContent = styled.div`
  position: fixed;
  inset: 0;
  z-index: ${({ theme }) => theme.zIndex.modal};
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 3.75rem 0 1rem;
  overflow-y: auto;
  overscroll-behavior: contain;
  outline: none;
`;

export const StyledLightboxPanel = styled.div`
  margin-block: auto;
  flex-shrink: 0;
  display: table;
  width: fit-content;
  max-width: 64rem;
  max-width: calc(100vw - 1.5rem);
  padding: 0.5rem;

  @media (min-width: 640px) {
    padding: 1rem;
  }
`;

export const StyledLightboxImage = styled.img`
  display: block;
  width: auto;
  max-width: 100%;
  height: auto;
  max-height: 70svh;
  object-fit: contain;
  user-select: none;
  -webkit-user-drag: none;

  @media (min-width: 640px) {
    max-height: 80vh;
  }
`;

export const StyledLightboxMeta = styled.div`
  width: 100%;
  max-width: 100%;
  box-sizing: border-box;
  margin-top: 0.75rem;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 0.5rem;
  align-items: baseline;
  overflow-wrap: anywhere;
  font-size: 0.75rem;
  color: ${({ theme }) => theme.mutedForeground};

  @media (min-width: 640px) {
    grid-template-columns: minmax(0, 1fr) auto auto;
    column-gap: 0.75rem;
  }

  > span,
  > time {
    min-width: 0;
  }

  > time {
    justify-self: end;
    white-space: nowrap;
  }

  p {
    grid-column: 1 / -1;
    max-width: 70ch;
    white-space: pre-line;
    line-height: 1.7;
    font-size: 0.875rem;
    color: ${({ theme }) => theme.foreground};
  }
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

export const StyledPhotoError = styled.button`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  width: 100%;
  min-height: 8rem;
  padding: 1rem;
  background: ${({ theme }) => theme.muted};
  color: ${({ theme }) => theme.foreground};
  border: 0;
  font: inherit;
  font-size: 0.8rem;
  cursor: pointer;
  span { text-decoration: underline; text-underline-offset: 0.25em; }
`;

export const StyledMore = styled.button`
  display: block;
  margin: 2rem auto 0;
  padding: 0.875rem 1.25rem;
  border: 1px solid ${({ theme }) => theme.border};
  background: none;
  color: ${({ theme }) => theme.foreground};
  font: inherit;
  font-size: 0.875rem;
  cursor: pointer;
  &:hover, &:focus-visible { border-color: ${({ theme }) => theme.accent}; }
`;
