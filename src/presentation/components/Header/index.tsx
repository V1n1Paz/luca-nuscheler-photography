import { Sun, Moon, Menu, X } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useThemeStore } from '../../../libs/zustand/theme';
import logoImg from '../../../assets/logo.png';
import { useHeader } from './hook';
import {
  StyledHeader,
  StyledBar,
  StyledBrand,
  StyledLogo,
  StyledBrandName,
  StyledWildlifeTag,
  StyledActions,
  StyledDesktopNav,
  StyledNavLink,
  StyledThemeToggle,
  StyledSunIcon,
  StyledMoonIcon,
  StyledBurger,
  StyledCategoriesBar,
  StyledCategoriesNav,
  StyledCategoryLink,
  StyledMobileMenu,
  StyledMobileNavLink,
} from './styles';

export function Header() {
  const { scrolled, open, setOpen } = useHeader();
  const { themeName, toggleTheme } = useThemeStore();
  const { t } = useTranslation();

  const solid = scrolled || open;
  const isDark = themeName === 'dark';

  return (
    <StyledHeader $solid={solid}>
      <StyledBar>
        <StyledBrand to="/">
          <StyledLogo src={logoImg} alt="Luca Nüscheler" />
          <StyledBrandName>NÜSCH</StyledBrandName>
          <StyledWildlifeTag>Wildlife</StyledWildlifeTag>
        </StyledBrand>

        <StyledActions>
          <StyledDesktopNav>
            <StyledNavLink to="/">{t('header.nav.home')}</StyledNavLink>
            <StyledNavLink to="/gallery">{t('header.nav.gallery')}</StyledNavLink>
            <StyledNavLink to="/about">{t('header.nav.about')}</StyledNavLink>
            <StyledNavLink to="/contact">{t('header.nav.contact')}</StyledNavLink>
          </StyledDesktopNav>

          <StyledThemeToggle
            onClick={toggleTheme}
            aria-label={isDark ? 'Ativar tema claro' : 'Ativar tema escuro'}
          >
            <StyledSunIcon $visible={!isDark}>
              <Sun size={17} />
            </StyledSunIcon>
            <StyledMoonIcon $visible={isDark}>
              <Moon size={17} />
            </StyledMoonIcon>
          </StyledThemeToggle>

          <StyledBurger
            onClick={() => setOpen(!open)}
            aria-label={open ? 'Fechar menu' : 'Abrir menu'}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </StyledBurger>
        </StyledActions>
      </StyledBar>

      <StyledCategoriesBar $tight={scrolled}>
        <StyledCategoriesNav>
          <StyledCategoryLink to="/gallery" activeOptions={{ exact: true }}>{t('header.categories.all')}</StyledCategoryLink>
          <StyledCategoryLink to="/gallery/birds">{t('header.categories.birds')}</StyledCategoryLink>
          <StyledCategoryLink to="/gallery/mammals">{t('header.categories.mammals')}</StyledCategoryLink>
          <StyledCategoryLink to="/gallery/landscapes">{t('header.categories.landscapes')}</StyledCategoryLink>
          <StyledCategoryLink to="/gallery/flora">{t('header.categories.flora')}</StyledCategoryLink>
          <StyledCategoryLink to="/gallery/macro">{t('header.categories.macro')}</StyledCategoryLink>
          <StyledCategoryLink to="/gallery/aerials">{t('header.categories.aerials')}</StyledCategoryLink>
        </StyledCategoriesNav>
      </StyledCategoriesBar>

      {open && (
        <StyledMobileMenu>
          <StyledMobileNavLink to="/">{t('header.nav.home')}</StyledMobileNavLink>
          <StyledMobileNavLink to="/gallery">{t('header.nav.gallery')}</StyledMobileNavLink>
          <StyledMobileNavLink to="/about">{t('header.nav.about')}</StyledMobileNavLink>
          <StyledMobileNavLink to="/contact">{t('header.nav.contact')}</StyledMobileNavLink>
        </StyledMobileMenu>
      )}
    </StyledHeader>
  );
}
