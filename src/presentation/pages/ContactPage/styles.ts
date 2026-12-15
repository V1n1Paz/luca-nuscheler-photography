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

// ── Bloco de apresentação ─────────────────────────────────────────────────────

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

export const StyledEmail = styled.a`
  display: block;
  margin-top: 1.5rem;
  font-family: ${({ theme }) => theme.fonts.sans};
  font-size: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: ${({ theme }) => theme.foreground};
  text-decoration: none;
  transition: color 300ms ease;

  &:hover {
    color: ${({ theme }) => theme.accent};
  }
`;

// ── Formulário ────────────────────────────────────────────────────────────────

export const StyledForm = styled.form`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;

  @media (min-width: 768px) {
    max-width: 32rem;
  }
`;

export const StyledField = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;

export const StyledLabel = styled.label`
  font-family: ${({ theme }) => theme.fonts.sans};
  font-size: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: ${({ theme }) => theme.mutedForeground};
`;

const controlBase = `
  font-family: inherit;
  font-size: 0.875rem;
  background: transparent;
  border: 1px solid;
  padding: 0.625rem 0.75rem;
  width: 100%;
  transition: border-color 200ms ease, box-shadow 200ms ease;
  outline: none;
`;

export const StyledInput = styled.input`
  ${controlBase}
  border-color: ${({ theme }) => theme.input};
  border-radius: ${({ theme }) => theme.radius};
  color: ${({ theme }) => theme.foreground};

  &:focus {
    border-color: ${({ theme }) => theme.ring};
    box-shadow: 0 0 0 1px ${({ theme }) => theme.ring};
  }
`;

export const StyledTextarea = styled.textarea`
  ${controlBase}
  border-color: ${({ theme }) => theme.input};
  border-radius: ${({ theme }) => theme.radius};
  color: ${({ theme }) => theme.foreground};
  resize: vertical;
  min-height: calc(6 * 1.5em + 2 * 0.625rem);

  &:focus {
    border-color: ${({ theme }) => theme.ring};
    box-shadow: 0 0 0 1px ${({ theme }) => theme.ring};
  }
`;

export const StyledSubmit = styled.button`
  align-self: flex-start;
  min-height: 2.75rem;
  padding: 0;
  background: none;
  border: none;
  border-bottom: 1px solid ${({ theme }) => theme.border};
  font-family: ${({ theme }) => theme.fonts.sans};
  font-size: 0.875rem;
  color: ${({ theme }) => theme.foreground};
  cursor: pointer;
  transition: color 300ms ease, border-bottom-color 300ms ease;

  &:hover {
    color: ${({ theme }) => theme.accent};
    border-bottom-color: ${({ theme }) => theme.accent};
  }

  &:focus-visible {
    outline: none;
    box-shadow: 0 0 0 2px ${({ theme }) => theme.ring};
  }
`;
