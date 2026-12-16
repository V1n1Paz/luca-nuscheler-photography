import styled from 'styled-components';

interface WrapperProps {
  $ratio: number;
}

export const StyledWrapper = styled.div<WrapperProps>`
  position: relative;
  width: 100%;
  padding-top: ${({ $ratio }) => `${$ratio * 100}%`};
  overflow: hidden;
`;

export const StyledImage = styled.img`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: contain;
  user-select: none;
  -webkit-user-drag: none;
  pointer-events: none;
`;

export const StyledShield = styled.div`
  position: absolute;
  inset: 0;
  z-index: 1;
`;
