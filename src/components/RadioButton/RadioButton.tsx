import styled from 'styled-components';
import { RadioButtonProps } from './RadioButton.types';

const Wrapper = styled.div<RadioButtonProps>`
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: ${({ disabled }) => (disabled ? 'not-allowed' : 'pointer')};
  background-color: ${({ disabled }) => (disabled ? '#cccccc' : 'transparent')};
  padding: 4px 8px;
  border-radius: 4px;
`;

const StyledInput = styled.input`
  cursor: inherit;
`;

const RadioButton = ({
  label = 'Option',
  disabled = false,
  checked,
  onChange,
}: RadioButtonProps) => {
  return (
    <Wrapper disabled={disabled}>
      <StyledInput
        type="radio"
        disabled={disabled}
        checked={checked}
        onChange={onChange}
        readOnly={!onChange}
      />
      <span>{label}</span>
    </Wrapper>
  );
};

export default RadioButton;
