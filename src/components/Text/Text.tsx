import styled from 'styled-components';
import { TextProps } from './Text.types';

const StyledText = styled.p<TextProps>`
  font-size: ${({ fontSize }) => fontSize || '1rem'};
  color: ${({ disabled }) => (disabled ? '#aaaaaa' : '#000000')};
  background-color: ${({ disabled }) => (disabled ? '#cccccc' : 'transparent')};
  cursor: ${({ disabled }) => (disabled ? 'not-allowed' : 'default')};
  padding: 4px;
`;

const Text = ({ content = 'Text', fontSize, disabled = false }: TextProps) => {
  return (
    <StyledText fontSize={fontSize} disabled={disabled}>
      {content}
    </StyledText>
  );
};

export default Text;
