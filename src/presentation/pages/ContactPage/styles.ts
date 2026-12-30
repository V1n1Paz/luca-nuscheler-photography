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
  gap: 2.5rem;

  @media (min-width: 768px) {
    display: grid;
    grid-template-columns: 0.9fr 1.1fr;
    gap: 5rem;
    align-items: start;
  }
`;

export const StyledIntro = styled.div`
  @media (min-width: 768px) {
    max-width: 24rem;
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

export const StyledDescription = styled.p`
  margin-top: 1rem;
  font-family: ${({ theme }) => theme.fonts.sans};
  font-size: 0.875rem;
  line-height: 1.75;
  color: ${({ theme }) => theme.mutedForeground};
`;

export const StyledContactActions = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;

  @media (min-width: 768px) {
    max-width: 32rem;
  }
`;

export const StyledContactButton = styled.a`
  display: flex;
  align-items: center;
  gap: 1rem;
  min-height: 4.5rem;
  padding: 1rem 1.125rem;
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: ${({ theme }) => theme.radius};
  background: ${({ theme }) => theme.card};
  color: ${({ theme }) => theme.cardForeground};
  text-decoration: none;
  font-family: ${({ theme }) => theme.fonts.sans};
  transition: border-color 300ms ease, background-color 300ms ease,
    transform 300ms ease;

  &:hover {
    border-color: ${({ theme }) => theme.accent};
    background: ${({ theme }) => theme.secondary};
    transform: translateY(-2px);
  }

  &:focus-visible {
    outline: none;
    box-shadow: 0 0 0 2px ${({ theme }) => theme.ring};
  }
`;

export const StyledContactIcon = styled.span`
  display: grid;
  place-items: center;
  width: 2.75rem;
  height: 2.75rem;
  flex: 0 0 2.75rem;
  border-radius: 9999px;
  background: ${({ theme }) => theme.accent};
  color: ${({ theme }) => theme.accentForeground};
`;

export const StyledContactLabel = styled.strong`
  display: block;
  font-size: 0.875rem;
  font-weight: 600;
`;

export const StyledContactValue = styled.small`
  display: block;
  margin-top: 0.2rem;
  color: ${({ theme }) => theme.mutedForeground};
  font-size: 0.75rem;
`;
