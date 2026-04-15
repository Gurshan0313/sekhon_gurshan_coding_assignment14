import styled from 'styled-components';
import { HeroImageProps } from './HeroImage.types';

const StyledHero = styled.div<HeroImageProps>`
  background-image: ${({ disabled, imageUrl }) =>
    disabled ? 'none' : `url(${imageUrl})`};
  background-color: ${({ disabled }) => (disabled ? '#cccccc' : '#000000')};
  background-size: cover;
  background-position: center;
  width: 100%;
  height: 400px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: ${({ disabled }) => (disabled ? 'not-allowed' : 'default')};

  @media (max-width: 768px) {
    height: 200px;
  }
`;

const Heading = styled.h1`
  color: white;
  font-size: 2rem;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.5);
`;

const HeroImage = ({
  imageUrl = 'https://via.placeholder.com/1200x400',
  heading = 'Hero Heading',
  disabled = false,
}: HeroImageProps) => {
  return (
    <StyledHero imageUrl={imageUrl} disabled={disabled}>
      <Heading>{heading}</Heading>
    </StyledHero>
  );
};

export default HeroImage;
