import styled, { css } from 'styled-components';
import { Link } from '@tanstack/react-router';

const iconLinkStyles = css`
  display: flex;
  align-items: center;
  color: ${({ theme }) => theme.mutedForeground};
  text-decoration: none;
  transition: color 300ms ease;

  &:hover {
    color: ${({ theme }) => theme.foreground};
  }
`;

export const StyledFooter = styled.footer`
  border-top: 1px solid ${({ theme }) => theme.border};
  padding: 2.5rem 0;

  @media (min-width: 640px) {
    padding: 2.5rem 0;
  }
`;

export const StyledInner = styled.div`
  margin: 0 auto;
  max-width: 80rem;
  padding: 0 1.25rem;
  display: grid;
  gap: 1.5rem;

  @media (min-width: 640px) {
    padding: 0 2rem;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
`;

export const StyledBrand = styled.div``;

export const StyledBrandRow = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

export const StyledFooterLogo = styled.img`
  width: 2rem;
  height: 2rem;
  object-fit: cover;
  object-position: center;
`;

export const StyledName = styled.span`
  font-family: ${({ theme }) => theme.fonts.serif};
  font-size: 1rem;
  color: ${({ theme }) => theme.foreground};
`;

export const StyledSmall = styled.p`
  margin-top: 0.25rem;
  font-size: 0.75rem;
  color: ${({ theme }) => theme.mutedForeground};
`;

export const StyledSocial = styled.div`
  display: flex;
  align-items: center;
  gap: 1.25rem;
`;

export const IconAnchor = styled.a`
  ${iconLinkStyles}
`;

export const IconLink = styled(Link)`
  ${iconLinkStyles}
`;
