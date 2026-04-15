import { render, screen } from '@testing-library/react';
import 'jest-styled-components';
import Text from './Text';

test('Text is visible', () => {
  render(<Text content="Hello World" />);
  expect(screen.getByText('Hello World')).toBeVisible();
});

test('Text background is grey when disabled', () => {
  const { container } = render(<Text content="Hello World" disabled={true} />);
  expect(container.firstChild).toHaveStyleRule('background-color', '#cccccc');
});
