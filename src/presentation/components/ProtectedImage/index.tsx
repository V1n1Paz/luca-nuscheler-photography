import { StyledWrapper, StyledImage, StyledShield } from './styles';

interface ProtectedImageProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  ratio?: number;
  fit?: 'contain' | 'cover';
  loading?: 'lazy' | 'eager';
  className?: string;
}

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
