import styled from 'styled-components';

export const StyledSection = styled.section`
  max-width: 80rem;
  margin: 0 auto;
  padding: 8rem 1.25rem 5rem;

  @media (min-width: 640px) {
    padding: 11rem 2rem 6rem;
  }
`;

export const StyledLayout = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2rem;

  @media (min-width: 768px) {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 4rem;
    align-items: center;
  }
`;

export const StyledPortrait = styled.img`
  display: block;
  width: 100%;
  height: auto;
  /* Sem cantos decorativos, sem sombra — a imagem fica nua */
`;

export const StyledContent = styled.div`
  @media (min-width: 768px) {
    max-width: 32rem;
  }
`;

export const StyledTitle = styled.h1`
  font-family: ${({ theme }) => theme.fonts.serif};
  font-size: 1.875rem;
  font-weight: 400;
  color: ${({ theme }) => theme.foreground};

  @media (min-width: 640px) {
    font-size: 2.25rem;
  }
`;

export const StyledBiography = styled.div`
  margin-top: 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
`;

export const StyledParagraph = styled.p`
  font-family: ${({ theme }) => theme.fonts.sans};
  font-size: 0.875rem;
  line-height: 1.75;
  color: ${({ theme }) => theme.mutedForeground};
`;

export const StyledFacts = styled.dl`
  margin-top: 2.5rem;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.5rem;
`;

export const StyledFactItem = styled.div``;

export const StyledFactLabel = styled.dt`
  font-family: ${({ theme }) => theme.fonts.sans};
  font-size: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: ${({ theme }) => theme.mutedForeground};
`;

export const StyledFactValue = styled.dd`
  margin: 0.25rem 0 0;
  font-family: ${({ theme }) => theme.fonts.sans};
  font-size: 0.75rem;
  color: ${({ theme }) => theme.foreground};
`;
