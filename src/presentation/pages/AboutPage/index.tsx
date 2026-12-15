import portraitSrc from '../../../assets/logo.png'; // substituir pelo retrato real
import {
  StyledSection,
  StyledLayout,
  StyledPortrait,
  StyledContent,
  StyledTitle,
  StyledBiography,
  StyledParagraph,
  StyledFacts,
  StyledFactItem,
  StyledFactLabel,
  StyledFactValue,
} from './styles';

export function AboutPage() {
  return (
    <StyledSection>
      <StyledLayout>
        {/* ── Retrato ─────────────────────────────────────────────────── */}
        <StyledPortrait
          src={portraitSrc}
          alt="Luca Nüscheler com sua câmera na Mata Atlântica"
          width={1200}
          height={1600}
          loading="lazy"
        />

        {/* ── Conteúdo ────────────────────────────────────────────────── */}
        <StyledContent>
          <StyledTitle>Sobre</StyledTitle>

          <StyledBiography>
            <StyledParagraph>
              Fotografar natureza é, antes de tudo, um exercício de paciência e
              presença. Luca Nüscheler percorre trilhas antes do amanhecer,
              aprende os ritmos das espécies e espera — às vezes horas — pelo
              instante em que luz, comportamento e enquadramento se alinham numa
              única imagem.
            </StyledParagraph>

            <StyledParagraph>
              Com base em Portugal e com trabalho recorrente no Brasil, Luca
              concentra-se nos biomas da Mata Atlântica e do Cerrado. Cada
              encontro registrado é real: sem recintos controlados, sem animais
              atraídos artificialmente. A câmera acompanha os movimentos do
              habitat, não o contrário.
            </StyledParagraph>

            <StyledParagraph>
              Colabora com organizações de conservação, publicou imagens em
              revistas de ciência e natureza e está disponível para trabalhos de
              campo, licenciamento e impressões de alta qualidade. Para qualquer
              assunto, a melhor forma de entrar em contato é pela página{' '}
              <a href="/contact">Contato</a>.
            </StyledParagraph>
          </StyledBiography>

          <StyledFacts>
            <StyledFactItem>
              <StyledFactLabel>Base</StyledFactLabel>
              <StyledFactValue>Porto, Portugal</StyledFactValue>
            </StyledFactItem>
            <StyledFactItem>
              <StyledFactLabel>Desde</StyledFactLabel>
              <StyledFactValue>2011</StyledFactValue>
            </StyledFactItem>
          </StyledFacts>
        </StyledContent>
      </StyledLayout>
    </StyledSection>
  );
}
