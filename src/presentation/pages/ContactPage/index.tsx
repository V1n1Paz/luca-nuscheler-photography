import { Camera, MessageCircle } from 'lucide-react';
import {
  StyledSection,
  StyledLayout,
  StyledIntro,
  StyledTitle,
  StyledDescription,
  StyledContactActions,
  StyledContactButton,
  StyledContactIcon,
  StyledContactLabel,
  StyledContactValue,
} from './styles';

export function ContactPage() {
  return (
    <StyledSection>
      <StyledLayout>
        <StyledIntro>
          <StyledTitle>Contato</StyledTitle>
          <StyledDescription>
            Para licenciamento de imagens, impressões de alta qualidade ou
            trabalhos de campo, entre em contato pelas redes abaixo.
          </StyledDescription>
        </StyledIntro>

        <StyledContactActions>
          <StyledContactButton
            href="https://wa.me/557399001299?text=Ol%C3%A1%2C%20gostaria%20de%20falar%20sobre%20o%20seu%20trabalho%20fotogr%C3%A1fico."
            target="_blank"
            rel="noreferrer noopener"
            aria-label="Entrar em contato pelo WhatsApp"
          >
            <StyledContactIcon><MessageCircle size={22} /></StyledContactIcon>
            <span>
              <StyledContactLabel>WhatsApp</StyledContactLabel>
              <StyledContactValue>+55 73 9900-1299</StyledContactValue>
            </span>
          </StyledContactButton>

          <StyledContactButton
            href="https://www.instagram.com/nuscheler.photography/"
            target="_blank"
            rel="noreferrer noopener"
            aria-label="Visitar o Instagram de NÜSCH Wildlife"
          >
            <StyledContactIcon><Camera size={22} /></StyledContactIcon>
            <span>
              <StyledContactLabel>Instagram</StyledContactLabel>
              <StyledContactValue>@nuscheler.photography</StyledContactValue>
            </span>
          </StyledContactButton>
        </StyledContactActions>
      </StyledLayout>
    </StyledSection>
  );
}
