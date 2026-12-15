import { useState, useEffect, useRef } from 'react';
import { Link } from '@tanstack/react-router';
import { photos } from '../../../data/photos';
import { ProtectedImage } from '../../components/ProtectedImage';
import { type Highlight } from '../../../data/highlights';
import {
  StyledHero,
  StyledSlide,
  StyledContrastOverlay,
  StyledTransparentShield,
  StyledHeroContent,
  StyledBrandTitle,
  StyledTagline,
  StyledGalleryAction,
  StyledHighlights,
  StyledSectionHeading,
  StyledSectionTitle,
  StyledSectionIntro,
  StyledHighlightsList,
  StyledHighlightArticle,
  StyledHighlightImageWrapper,
  StyledHighlightText,
  StyledHighlightLocation,
  StyledHighlightTitle,
  StyledHighlightDescription,
  StyledFullGalleryAction,
} from './styles';

// ── Fotografias do Hero ───────────────────────────────────────────────────────
const heroPhotos = [
  photos.find((p) => p.id === 'landscapes-01')!,
  photos.find((p) => p.id === 'birds-01')!,
  photos.find((p) => p.id === 'mammals-01')!,
];

// ── Destaques ─────────────────────────────────────────────────────────────────
const highlights: Highlight[] = [
  {
    photo: photos.find((p) => p.id === 'birds-02')!,
    description:
      'Às 5h da manhã, antes de o sol tocar o dossel, o canto do tucano ecoa pelo vale. Foram três dias no mesmo ponto de observação até que ele pousou exatamente na altura dos olhos, com a luz lateral iluminando o bico dourado-esverdeado.',
  },
  {
    photo: photos.find((p) => p.id === 'mammals-01')!,
    description:
      'A onça desceu até o barranco do rio ao entardecer. Sessenta metros de distância, câmera sobre tripé de baixo perfil, respiração controlada. O encontro durou dezoito minutos — o suficiente para este retrato.',
  },
  {
    photo: photos.find((p) => p.id === 'flora-01')!,
    description:
      'Orquídeas deste género vivem exclusivamente em altitudes acima de 900 metros, onde a névoa matinal cobre o solo durante horas. Encontrá-las exige subir trilhas antes do amanhecer e esperar que a névoa levante para revelar a cor.',
  },
  {
    photo: photos.find((p) => p.id === 'macro-01')!,
    description:
      'O besouro dourado da Mata Atlântica mede menos de dois centímetros. A lente macro a 1:1 revela a estrutura metálica da carapaça — um reflexo perfeito da vegetação ao redor que o olho humano, sem ampliação, jamais percebe.',
  },
  {
    photo: photos.find((p) => p.id === 'aerials-01')!,
    description:
      'Visto do alto, o Rio Paraná traça meandros numa escala impossível de imaginar ao nível do solo. O drone revelou ilhas temporárias que surgem e desaparecem conforme o nível da água sobe e desce com as chuvas do planalto.',
  },
];

// ── Componente ────────────────────────────────────────────────────────────────

export function IndexPage() {
  const [activeIndex, setActiveIndex] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Prefere movimento reduzido: mantém foto estática
  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  useEffect(() => {
    if (prefersReducedMotion) return;

    timerRef.current = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % heroPhotos.length);
    }, 6000);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [prefersReducedMotion]);

  return (
    <>
      {/* ── Hero ──────────────────────────────────────────────────────── */}
      <StyledHero>
        {heroPhotos.map((photo, i) => (
          <StyledSlide key={photo.id} $active={i === activeIndex}>
            <img
              src={photo.src}
              alt={photo.title}
              width={photo.width}
              height={photo.height}
              loading={i === 0 ? 'eager' : 'lazy'}
              draggable={false}
            />
          </StyledSlide>
        ))}

        <StyledContrastOverlay aria-hidden="true" />

        <StyledTransparentShield
          onContextMenu={(e) => e.preventDefault()}
          aria-hidden="true"
        />

        <StyledHeroContent>
          <StyledBrandTitle>NÜSCH</StyledBrandTitle>
          <StyledTagline>Capturando o selvagem</StyledTagline>
          <StyledGalleryAction as={Link} to="/gallery">
            Ver galeria
          </StyledGalleryAction>
        </StyledHeroContent>
      </StyledHero>

      {/* ── Destaques ─────────────────────────────────────────────────── */}
      <StyledHighlights>
        <StyledSectionHeading>
          <StyledSectionTitle>Destaques</StyledSectionTitle>
          <StyledSectionIntro>
            Imagens e histórias da Mata Atlântica — cada fotografia carrega o
            relato do momento em que foi feita.
          </StyledSectionIntro>
        </StyledSectionHeading>

        <StyledHighlightsList>
          {highlights.map((highlight, index) => (
            <StyledHighlightArticle key={highlight.photo.id} $flip={index % 2 !== 0}>
              <StyledHighlightImageWrapper>
                <ProtectedImage
                  src={highlight.photo.src}
                  alt={highlight.photo.title}
                  width={highlight.photo.width}
                  height={highlight.photo.height}
                  loading="lazy"
                />
              </StyledHighlightImageWrapper>

              <StyledHighlightText>
                <StyledHighlightLocation>
                  {highlight.photo.location}
                </StyledHighlightLocation>
                <StyledHighlightTitle>{highlight.photo.title}</StyledHighlightTitle>
                <StyledHighlightDescription>
                  {highlight.description}
                </StyledHighlightDescription>
              </StyledHighlightText>
            </StyledHighlightArticle>
          ))}
        </StyledHighlightsList>

        <StyledFullGalleryAction as={Link} to="/gallery">
          Ver a galeria completa
        </StyledFullGalleryAction>
      </StyledHighlights>
    </>
  );
}
