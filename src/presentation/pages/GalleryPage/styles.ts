import styled from 'styled-components';

export const StyledSection = styled.section`
  max-width: 80rem;
  margin: 0 auto;
  padding: 8rem 1.25rem 5rem;

  @media (min-width: 640px) {
    padding: 11rem 2rem 6rem;
  }
`;

export const StyledHeading = styled.div`
  max-width: 28rem;
`;

export const StyledTitle = styled.h1`
  font-family: ${({ theme }) => theme.fonts.serif};
  font-size: 1.5rem;
  color: ${({ theme }) => theme.foreground};
  font-weight: 400;

  @media (min-width: 640px) {
    font-size: 2.25rem;
  }
`;

export const StyledDescription = styled.p`
  margin-top: 0.75rem;
  font-family: ${({ theme }) => theme.fonts.sans};
  font-size: 0.875rem;
  line-height: 1.7;
  color: ${({ theme }) => theme.mutedForeground};
`;

export const StyledGalleryArea = styled.div`
  margin-top: 2rem;

  @media (min-width: 640px) {
    margin-top: 3rem;
  }
`;
