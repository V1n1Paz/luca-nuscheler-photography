import { type CategorySlug } from './photos';

export interface Category {
  slug: CategorySlug;
  /** Rota para esta categoria no header e no router */
  route: string;
  title: string;
  description: string;
}

export const categories: Category[] = [
  {
    slug: 'birds',
    route: '/gallery/birds',
    title: 'Aves',
    description:
      'Fotografias de aves silvestres capturadas em seus habitats naturais, do litoral às florestas mais densas do interior.',
  },
  {
    slug: 'mammals',
    route: '/gallery/mammals',
    title: 'Mamíferos',
    description:
      'Encontros reais com mamíferos selvagens — onças, lobos-guarás e outros habitantes das savanas e florestas brasileiras.',
  },
  {
    slug: 'landscapes',
    route: '/gallery/landscapes',
    title: 'Paisagens',
    description:
      'A luz transformando biomas brasileiros — Mata Atlântica, Cerrado, Pantanal e Amazônia registrados em diferentes estações e horários.',
  },
  {
    slug: 'flora',
    route: '/gallery/flora',
    title: 'Flora',
    description:
      'Orquídeas, bromélias e a vegetação singular de cada bioma, registrada com atenção às texturas e à paleta de cores da natureza.',
  },
  {
    slug: 'macro',
    route: '/gallery/macro',
    title: 'Macro',
    description:
      'O mundo em escala reduzida — insetos, fungos e detalhes invisíveis a olho nu, revelados pela fotografia macro.',
  },
  {
    slug: 'aerials',
    route: '/gallery/aerials',
    title: 'Aéreas',
    description:
      'Vista de cima: rios, florestas e padrões do território brasileiro captados com drone a altitudes que revelam uma nova perspectiva.',
  },
];

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}
