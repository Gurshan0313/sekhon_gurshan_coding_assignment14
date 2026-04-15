import styled from 'styled-components';
import { DropdownProps } from './Dropdown.types';

const StyledSelect = styled.select<DropdownProps>`
  background-color: ${({ disabled, backgroundColor }) =>
    disabled ? '#cccccc' : backgroundColor || '#ffffff'};
  color: ${({ disabled }) => (disabled ? '#aaaaaa' : '#000000')};
  cursor: ${({ disabled }) => (disabled ? 'not-allowed' : 'pointer')};
  padding: 8px 12px;
  border: 1px solid #ccc;
  border-radius: 4px;
  font-size: 1rem;
  width: 100%;
  max-width: 300px;
`;

const Dropdown = ({
  options = ['Option 1', 'Option 2'],
  backgroundColor,
  disabled = false,
  onChange,
}: DropdownProps) => {
  return (
    <StyledSelect
      backgroundColor={backgroundColor}
      disabled={disabled}
      onChange={onChange}
    >
      {options.map((opt) => (
        <option key={opt}>{opt}</option>
      ))}
    </StyledSelect>
  );
};

export default Dropdown;
