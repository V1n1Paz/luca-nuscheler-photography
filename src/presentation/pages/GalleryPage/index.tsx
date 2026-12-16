import { type Photo } from '../../../data/photos';
import { MasonryGallery } from '../../components/MasonryGallery';
import {
  StyledSection,
  StyledHeading,
  StyledTitle,
  StyledDescription,
  StyledGalleryArea,
} from './styles';

interface GalleryPageProps {
  title: string;
  description: string;
  photos: Photo[];
}

export function GalleryPage({ title, description, photos }: GalleryPageProps) {
  return (
    <StyledSection>
      <StyledHeading>
        <StyledTitle>{title}</StyledTitle>
        <StyledDescription>{description}</StyledDescription>
      </StyledHeading>

      <StyledGalleryArea>
        <MasonryGallery photos={photos} />
      </StyledGalleryArea>
    </StyledSection>
  );
}
