import styled from 'styled-components';
import { ButtonProps } from './Button.types';

const StyledButton = styled.button<ButtonProps>`
  background-color: ${({ disabled, backgroundColor }) =>
    disabled ? '#cccccc' : backgroundColor || '#007bff'};
  color: ${({ disabled }) => (disabled ? '#666666' : '#ffffff')};
  cursor: ${({ disabled }) => (disabled ? 'not-allowed' : 'pointer')};
  padding: 10px 20px;
  border: none;
  border-radius: 4px;
  font-size: 1rem;
  width: 100%;
  max-width: 300px;
  @media (max-width: 768px) {
    max-width: 100%;
  }
`;

const Button = ({
  label = 'Click Me',
  backgroundColor,
  disabled = false,
  onClick,
}: ButtonProps) => {
  return (
    <StyledButton
      backgroundColor={backgroundColor}
      disabled={disabled}
      onClick={onClick}
    >
      {label}
    </StyledButton>
  );
};

export default Button;
