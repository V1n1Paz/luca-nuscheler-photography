import styled from 'styled-components';
import { Link } from '@tanstack/react-router';

interface SolidProp {
  $solid: boolean;
}

interface BrandProp {
  $scrolled: boolean;
}

interface LogoProp {
  $scrolled: boolean;
}

interface TightProp {
  $tight: boolean;
}

interface VisibleProp {
  $visible: boolean;
}

export const StyledHeader = styled.header<SolidProp>`
  position: fixed;
  inset: 0 0 auto 0;
  z-index: ${({ theme }) => theme.zIndex.header};
  background-color: ${({ $solid, theme }) =>
    $solid
      ? `color-mix(in oklab, ${theme.background} 85%, transparent)`
      : 'transparent'};
  backdrop-filter: ${({ $solid }) => ($solid ? 'blur(12px)' : 'none')};
  transition: background-color 500ms ease, backdrop-filter 500ms ease;
`;

export const StyledBar = styled.div`
  max-width: 80rem;
  margin: 0 auto;
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  gap: 1rem;
  padding: 1rem 1.25rem;

  @media (min-width: 640px) {
    padding: 1rem 2rem;
  }
`;

export const StyledBrand = styled(Link)<BrandProp>`
  display: flex;
  align-items: center;
  gap: 0.625rem;
  width: fit-content;
  max-width: 100%;
  padding: 0.35rem 0.6rem;
  text-decoration: none;
  color: ${({ theme }) => theme.foreground};
  background-color: ${({ $scrolled, theme }) =>
    $scrolled
      ? 'transparent'
      : `color-mix(in oklab, ${theme.background} 82%, transparent)`};
  border-color: ${({ $scrolled, theme }) =>
    $scrolled
      ? 'transparent'
      : `color-mix(in oklab, ${theme.foreground} 16%, transparent)`};
  border-radius: 0.75rem;
  box-shadow: ${({ $scrolled }) =>
    $scrolled ? 'none' : '0 4px 18px rgb(0 0 0 / 18%)'};
  backdrop-filter: ${({ $scrolled }) =>
    $scrolled ? 'none' : 'blur(10px) saturate(120%)'};
  min-width: 0;
  transition:
    background-color 900ms ease,
    border-color 900ms ease,
    box-shadow 900ms ease,
    backdrop-filter 900ms ease,
    transform 900ms ease;

  @supports not (backdrop-filter: blur(1px)) {
    background-color: ${({ $scrolled, theme }) =>
      $scrolled ? 'transparent' : theme.background};
  }
`;

export const StyledLogo = styled.img<LogoProp>`
  height: 2rem;
  width: 8rem;
  object-fit: cover;
  object-position: center;
  flex-shrink: 0;
  transform: ${({ $scrolled }) =>
    $scrolled ? 'translateX(-0.6rem)' : 'translateX(0)'};
  transition: transform 500ms ease;

  @media (min-width: 640px) {
    height: 2.25rem;
    width: 9rem;
  }
`;

export const StyledBrandName = styled.span`
  font-family: ${({ theme }) => theme.fonts.serif};
  font-size: 1.125rem;
  letter-spacing: -0.01em;
  color: ${({ theme }) => theme.foreground};
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;

  @media (min-width: 640px) {
    font-size: 1.25rem;
  }
`;

export const StyledWildlifeTag = styled.span`
  display: none;
  font-family: ${({ theme }) => theme.fonts.sans};
  font-size: 0.65rem;
  text-transform: uppercase;
  letter-spacing: 0.28em;
  color: ${({ theme }) => theme.mutedForeground};
  margin-left: 0.5rem;
  flex-shrink: 0;

  @media (min-width: 640px) {
    display: inline;
  }
`;

export const StyledActions = styled.div`
  display: flex;
  align-items: center;
  flex-shrink: 0;
  gap: 0.25rem;

  @media (min-width: 640px) {
    gap: 1.5rem;
  }
`;

export const StyledDesktopNav = styled.nav`
  display: none;

  @media (min-width: 640px) {
    display: flex;
    gap: 1.75rem;
    font-size: 0.875rem;
    font-family: ${({ theme }) => theme.fonts.sans};
  }
`;

export const StyledNavLink = styled(Link)`
  color: ${({ theme }) => theme.mutedForeground};
  text-decoration: none;
  transition: color 300ms ease;

  &:hover,
  &[data-status='active'] {
    color: ${({ theme }) => theme.foreground};
  }
`;

export const StyledThemeToggle = styled.button`
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 2.25rem;
  height: 2.25rem;
  border: none;
  background: none;
  cursor: pointer;
  color: color-mix(in oklab, ${({ theme }) => theme.foreground} 70%, transparent);
  border-radius: 50%;
  transition: color 300ms ease;

  &:hover {
    color: ${({ theme }) => theme.foreground};
  }

  &:focus-visible {
    outline: none;
    box-shadow: 0 0 0 1px ${({ theme }) => theme.ring};
  }
`;

export const StyledSunIcon = styled.span<VisibleProp>`
  position: absolute;
  display: flex;
  transition: transform 500ms ease, opacity 500ms ease;
  transform: ${({ $visible }) => ($visible ? 'rotate(0deg) scale(1)' : 'rotate(-90deg) scale(0)')};
  opacity: ${({ $visible }) => ($visible ? 1 : 0)};
`;

export const StyledMoonIcon = styled.span<VisibleProp>`
  position: absolute;
  display: flex;
  transition: transform 500ms ease, opacity 500ms ease;
  transform: ${({ $visible }) => ($visible ? 'rotate(0deg) scale(1)' : 'rotate(90deg) scale(0)')};
  opacity: ${({ $visible }) => ($visible ? 1 : 0)};
`;

export const StyledBurger = styled.button`
  display: grid;
  place-items: center;
  width: 2.25rem;
  height: 2.25rem;
  border: none;
  background: none;
  cursor: pointer;
  color: color-mix(in oklab, ${({ theme }) => theme.foreground} 70%, transparent);
  border-radius: 50%;
  transition: color 300ms ease;

  &:hover {
    color: ${({ theme }) => theme.foreground};
  }

  @media (min-width: 640px) {
    display: none;
  }
`;

export const StyledCategoriesBar = styled.div<TightProp>`
  max-width: 80rem;
  margin: 0 auto;
  overflow-x: auto;
  scrollbar-width: none;
  padding-bottom: ${({ $tight }) => ($tight ? '0.5rem' : '0.75rem')};
  transition: padding-bottom 500ms ease;

  &::-webkit-scrollbar {
    display: none;
  }

  @media (min-width: 640px) {
    padding-bottom: ${({ $tight }) => ($tight ? '0.75rem' : '1rem')};
  }
`;

export const StyledCategoriesNav = styled.nav`
  display: flex;
  gap: 1.25rem;
  white-space: nowrap;
  padding: 0 1.25rem;
  font-family: ${({ theme }) => theme.fonts.sans};
  font-size: 0.65rem;
  text-transform: uppercase;
  letter-spacing: 0.18em;

  @media (min-width: 640px) {
    gap: 1.5rem;
    padding: 0 2rem;
    font-size: 0.7rem;
    letter-spacing: 0.2em;
  }
`;

export const StyledCategoryLink = styled(Link)`
  display: flex;
  align-items: center;
  min-height: 2.25rem;
  border-bottom: 1px solid transparent;
  color: ${({ theme }) => theme.mutedForeground};
  text-decoration: none;
  transition: color 300ms ease, border-bottom-color 300ms ease;

  &:hover {
    color: ${({ theme }) => theme.foreground};
  }

  &[data-status='active'] {
    color: ${({ theme }) => theme.foreground};
    border-bottom-color: ${({ theme }) => theme.accent};
  }
`;

export const StyledMobileMenu = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  border-top: 1px solid ${({ theme }) => theme.border};
  padding: 1.25rem;
  font-size: 0.875rem;
  font-family: ${({ theme }) => theme.fonts.sans};

  @media (min-width: 640px) {
    display: none;
  }
`;

export const StyledMobileNavLink = styled(Link)`
  color: ${({ theme }) => theme.mutedForeground};
  text-decoration: none;
  transition: color 300ms ease;

  &:hover,
  &[data-status='active'] {
    color: ${({ theme }) => theme.foreground};
  }
`;
