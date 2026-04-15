import styled from 'styled-components';
import { LabelProps } from './Label.types';

const StyledLabel = styled.label<LabelProps>`
  color: ${({ disabled, color }) =>
    disabled ? '#aaaaaa' : color || '#000000'};
  cursor: ${({ disabled }) => (disabled ? 'not-allowed' : 'default')};
  font-size: 1rem;
  background-color: ${({ disabled }) => (disabled ? '#cccccc' : 'transparent')};
  padding: 4px 8px;
  display: inline-block;
`;

const Label = ({ text = 'Label', color, disabled = false }: LabelProps) => {
  return (
    <StyledLabel color={color} disabled={disabled}>
      {text}
    </StyledLabel>
  );
};

export default Label;
