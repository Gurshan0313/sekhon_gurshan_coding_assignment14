import styled from 'styled-components';
import { ImgProps } from './Img.types';

const StyledImg = styled.img<ImgProps>`
  opacity: ${({ disabled }) => (disabled ? '0.4' : '1')};
  cursor: ${({ disabled }) => (disabled ? 'not-allowed' : 'default')};
  width: ${({ width }) => width || '100%'};
  max-width: 100%;
  background-color: ${({ disabled }) => (disabled ? '#cccccc' : 'transparent')};
  display: block;
`;

const Img = ({
  src = 'https://via.placeholder.com/300',
  alt = 'image',
  width,
  disabled = false,
}: ImgProps) => {
  return <StyledImg src={src} alt={alt} width={width} disabled={disabled} />;
};

export default Img;
