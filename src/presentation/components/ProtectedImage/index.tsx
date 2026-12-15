import { StyledWrapper, StyledImage, StyledShield } from './styles';

interface ProtectedImageProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** Proporção explícita (height / width). Se omitida, calcula a partir de width/height. */
  ratio?: number;
  fit?: 'contain' | 'cover';
  loading?: 'lazy' | 'eager';
  className?: string;
}

/**
 * Componente de imagem com:
 * - Proporção reservada antes do carregamento (reduz layout shift)
 * - Camada transparente que bloqueia menu de contexto e arrastar
 * - Carregamento adiado por padrão
 */
export function ProtectedImage({
  src,
  alt,
  width,
  height,
  ratio,
  loading = 'lazy',
  className,
}: ProtectedImageProps) {
  const computedRatio = ratio ?? height / width;

  return (
    <StyledWrapper $ratio={computedRatio} className={className}>
      <StyledImage
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading={loading}
        draggable={false}
      />
      <StyledShield
        onContextMenu={(e) => e.preventDefault()}
        aria-hidden="true"
      />
    </StyledWrapper>
  );
}
