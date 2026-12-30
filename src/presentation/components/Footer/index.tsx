import { Aperture, Camera, Mail } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import brandIconImg from '../../../assets/logo-icon.png';
import {
  StyledFooter,
  StyledInner,
  StyledBrand,
  StyledBrandRow,
  StyledFooterLogo,
  StyledName,
  StyledSmall,
  StyledSocial,
  IconAnchor,
  IconLink,
} from './styles';

export function Footer() {
  const { t } = useTranslation();

  return (
    <StyledFooter>
      <StyledInner>
        <StyledBrand>
          <StyledBrandRow>
            <StyledFooterLogo src={brandIconImg} alt="NÜSCH" />
            <StyledName>{t('footer.name')}</StyledName>
          </StyledBrandRow>
          <StyledSmall>
            © {new Date().getFullYear()} — {t('footer.tagline')}
          </StyledSmall>
        </StyledBrand>

        <StyledSocial>
          <IconAnchor
            href="#"
            target="_blank"
            rel="noreferrer noopener"
            aria-label={t('footer.social.instagram')}
          >
            <Aperture size={17} />
          </IconAnchor>
          <IconAnchor
            href="#"
            target="_blank"
            rel="noreferrer noopener"
            aria-label={t('footer.social.fivehundredpx')}
          >
            <Camera size={17} />
          </IconAnchor>
          <IconLink to="/contact" aria-label={t('footer.social.contact')}>
            <Mail size={17} />
          </IconLink>
        </StyledSocial>
      </StyledInner>
    </StyledFooter>
  );
}
