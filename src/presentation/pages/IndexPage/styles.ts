import styled from 'styled-components';

// ────────────────────────────────────────────────────────────────────────────
// Hero Section
// ────────────────────────────────────────────────────────────────────────────

export const StyledHero = styled.section`
  position: relative;
  width: 100%;
  height: 80svh;
  min-height: 440px;
  overflow: hidden;

  @media (min-width: 640px) {
    height: 92vh;
    min-height: 520px;
  }
`;

export const StyledSlide = styled.div<{ $active: boolean }>`
  position: absolute;
  inset: 0;
  opacity: ${({ $active }) => ($active ? 1 : 0)};
  transition: opacity 2000ms ease;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    user-select: none;
    -webkit-user-drag: none;
    pointer-events: none;
  }
`;

/** Gradiente de contraste: escuro no topo e forte na base */
export const StyledContrastOverlay = styled.div`
  position: absolute;
  inset: 0;
  background: linear-gradient(
    to bottom,
    rgb(0 0 0 / 28%) 0%,
    rgb(0 0 0 / 0%) 35%,
    rgb(0 0 0 / 0%) 50%,
    rgb(0 0 0 / 55%) 100%
  );
  pointer-events: none;
`;

/** Camada transparente sobre todas as fotos — bloqueia menu de contexto */
export const StyledTransparentShield = styled.div`
  position: absolute;
  inset: 0;
  z-index: 1;
`;

/** Bloco de texto centralizado na base */
export const StyledHeroContent = styled.div`
  position: absolute;
  inset: 0;
  z-index: 2;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-end;
  text-align: center;
  padding: 0 1.25rem 4.5rem;

  @media (min-width: 640px) {
    padding: 0 1.25rem 7.5rem;
  }
`;

export const StyledBrandTitle = styled.h1`
  font-family: ${({ theme }) => theme.fonts.serif};
  font-size: 2.5rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  /* Creme da marca — independente do tema, pois o fundo é sempre escuro */
  color: oklch(0.97 0.008 85);
  text-shadow: 0 2px 12px rgb(0 0 0 / 45%);

  @media (min-width: 640px) {
    font-size: 3.75rem;
  }

  @media (min-width: 1024px) {
    font-size: 4.5rem;
  }
`;

export const StyledTagline = styled.p`
  margin-top: 0.875rem;
  font-family: ${({ theme }) => theme.fonts.sans};
  font-size: 0.65rem;
  text-transform: uppercase;
  letter-spacing: 0.28em;
  font-weight: 500;
  color: oklch(0.93 0.008 85 / 80%);

  @media (min-width: 640px) {
    font-size: 0.75rem;
  }
`;

export const StyledGalleryAction = styled.a`
  display: inline-flex;
  align-items: center;
  margin-top: 2rem;
  min-height: 2.75rem;
  font-family: ${({ theme }) => theme.fonts.sans};
  font-size: 0.8rem;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  text-decoration: none;
  color: oklch(0.97 0.008 85);
  border-bottom: 1px solid oklch(0.97 0.008 85 / 40%);
  transition: border-bottom-color 300ms ease;

  @media (min-width: 640px) {
    margin-top: 2.5rem;
  }

  &:hover {
    border-bottom-color: oklch(0.97 0.008 85 / 90%);
  }
`;

// ────────────────────────────────────────────────────────────────────────────
// Highlights Section
// ────────────────────────────────────────────────────────────────────────────

export const StyledHighlights = styled.section`
  max-width: 72rem;
  margin: 0 auto;
  padding: 4rem 1.25rem;

  @media (min-width: 640px) {
    padding: 6rem 2rem;
  }
`;

export const StyledSectionHeading = styled.div`
  max-width: 36rem;
`;

export const StyledSectionTitle = styled.h2`
  font-family: ${({ theme }) => theme.fonts.serif};
  font-size: 1.5rem;
  font-weight: 400;
  color: ${({ theme }) => theme.foreground};

  @media (min-width: 640px) {
    font-size: 1.875rem;
  }
`;

export const StyledSectionIntro = styled.p`
  margin-top: 0.75rem;
  font-family: ${({ theme }) => theme.fonts.sans};
  font-size: 0.875rem;
  line-height: 1.75;
  color: ${({ theme }) => theme.mutedForeground};
`;

export const StyledHighlightsList = styled.div`
  margin-top: 3rem;
  display: flex;
  flex-direction: column;
  gap: 4rem;

  @media (min-width: 640px) {
    margin-top: 4rem;
    gap: 6rem;
  }
`;

interface HighlightItemProps {
  $flip: boolean;
}

export const StyledHighlightArticle = styled.article<HighlightItemProps>`
  display: flex;
  flex-direction: column;
  gap: 2rem;

  @media (min-width: 768px) {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 3rem;
    align-items: center;
    /* Alternância: foto à esquerda por padrão; quando $flip, texto à esquerda */
    direction: ${({ $flip }) => ($flip ? 'rtl' : 'ltr')};

    & > * {
      direction: ltr;
    }
  }
`;

export const StyledHighlightImageWrapper = styled.div`
  width: 100%;
`;

export const StyledHighlightText = styled.div``;

export const StyledHighlightLocation = styled.p`
  font-family: ${({ theme }) => theme.fonts.sans};
  font-size: 0.65rem;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: ${({ theme }) => theme.mutedForeground};
`;

export const StyledHighlightTitle = styled.h3`
  margin-top: 0.5rem;
  font-family: ${({ theme }) => theme.fonts.serif};
  font-size: 1.25rem;
  font-weight: 400;
  color: ${({ theme }) => theme.foreground};

  @media (min-width: 640px) {
    font-size: 1.5rem;
  }
`;

export const StyledHighlightDescription = styled.p`
  margin-top: 1rem;
  font-family: ${({ theme }) => theme.fonts.sans};
  font-size: 0.875rem;
  line-height: 1.75;
  color: ${({ theme }) => theme.mutedForeground};
`;

export const StyledFullGalleryAction = styled.a`
  display: inline-flex;
  align-items: center;
  margin-top: 3.5rem;
  min-height: 2.75rem;
  font-family: ${({ theme }) => theme.fonts.sans};
  font-size: 0.8rem;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  text-decoration: none;
  color: ${({ theme }) => theme.foreground};
  border-bottom: 1px solid ${({ theme }) => theme.border};
  transition: color 300ms ease, border-bottom-color 300ms ease;

  @media (min-width: 640px) {
    margin-top: 5rem;
  }

  &:hover {
    color: ${({ theme }) => theme.accent};
    border-bottom-color: ${({ theme }) => theme.accent};
  }
`;
