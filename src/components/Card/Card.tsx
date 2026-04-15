import styled from 'styled-components';
import { CardProps } from './Card.types';

const StyledCard = styled.div<CardProps>`
  background-color: ${({ disabled, backgroundColor }) =>
    disabled ? '#cccccc' : backgroundColor || '#ffffff'};
  color: ${({ disabled }) => (disabled ? '#aaaaaa' : '#000000')};
  cursor: ${({ disabled }) => (disabled ? 'not-allowed' : 'default')};
  border-radius: 8px;
  padding: 20px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  max-width: 350px;
  width: 100%;

  @media (max-width: 768px) {
    max-width: 100%;
  }
`;

const Card = ({
  title = 'Card Title',
  body = 'Card content goes here.',
  backgroundColor,
  disabled = false,
}: CardProps) => {
  return (
    <StyledCard backgroundColor={backgroundColor} disabled={disabled}>
      <h2>{title}</h2>
      <p>{body}</p>
    </StyledCard>
  );
};

export default Card;
