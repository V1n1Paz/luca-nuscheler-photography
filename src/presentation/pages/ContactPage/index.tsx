import { useState, type FormEvent } from 'react';
import {
  StyledSection,
  StyledLayout,
  StyledIntro,
  StyledTitle,
  StyledDescription,
  StyledEmail,
  StyledForm,
  StyledField,
  StyledLabel,
  StyledInput,
  StyledTextarea,
  StyledSubmit,
} from './styles';

const EMAIL = 'estudio@lucanuscheler.com';

export function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    // O formulário é demonstrativo: nenhuma mensagem é enviada ou armazenada.
    setSubmitted(true);
    (e.target as HTMLFormElement).reset();
  }

  return (
    <StyledSection>
      <StyledLayout>
        {/* ── Bloco de apresentação ──────────────────────────────────── */}
        <StyledIntro>
          <StyledTitle>Contato</StyledTitle>

          <StyledDescription>
            Para licenciamento de imagens, impressões de alta qualidade ou
            trabalhos de campo, entre em contato. Respondo a todas as mensagens
            normalmente em dois ou três dias.
          </StyledDescription>

          <StyledEmail
            href={`mailto:${EMAIL}`}
            aria-label={`Enviar email para ${EMAIL}`}
          >
            {EMAIL}
          </StyledEmail>
        </StyledIntro>

        {/* ── Formulário ─────────────────────────────────────────────── */}
        <StyledForm onSubmit={handleSubmit} noValidate={false}>
          <StyledField>
            <StyledLabel htmlFor="contact-name">Nome</StyledLabel>
            <StyledInput
              id="contact-name"
              type="text"
              name="name"
              required
              autoComplete="name"
              placeholder="O seu nome"
            />
          </StyledField>

          <StyledField>
            <StyledLabel htmlFor="contact-email">Email</StyledLabel>
            <StyledInput
              id="contact-email"
              type="email"
              name="email"
              required
              autoComplete="email"
              inputMode="email"
              placeholder="o.seu@email.com"
            />
          </StyledField>

          <StyledField>
            <StyledLabel htmlFor="contact-message">Mensagem</StyledLabel>
            <StyledTextarea
              id="contact-message"
              name="message"
              required
              placeholder="Escreva a sua mensagem…"
            />
          </StyledField>

          <StyledSubmit type="submit">
            {submitted ? 'Enviar novamente' : 'Enviar'}
          </StyledSubmit>

          {submitted && (
            <p
              role="status"
              aria-live="polite"
              style={{
                fontSize: '0.8rem',
                opacity: 0.7,
                fontFamily: 'inherit',
              }}
            >
              Mensagem registada — esta é uma demonstração e não implica entrega
              real. Para garantir contato, use o email acima.
            </p>
          )}
        </StyledForm>
      </StyledLayout>
    </StyledSection>
  );
}
