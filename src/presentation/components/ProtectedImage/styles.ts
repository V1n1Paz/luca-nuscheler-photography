import styled from 'styled-components';

interface WrapperProps {
  $ratio: number;
}

export const StyledWrapper = styled.div<WrapperProps>`
  position: relative;
  width: 100%;
  /* Reserva espaço antes do carregamento usando padding-top com a proporção da imagem */
  padding-top: ${({ $ratio }) => `${$ratio * 100}%`};
  overflow: hidden;
`;

export const StyledImage = styled.img`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: contain;
  /* Dificulta arrastar a imagem pelo mecanismo nativo do navegador */
  user-select: none;
  -webkit-user-drag: none;
  pointer-events: none;
`;

/** Camada transparente que bloqueia o menu de contexto do navegador */
export const StyledShield = styled.div`
  position: absolute;
  inset: 0;
  z-index: 1;
`;
