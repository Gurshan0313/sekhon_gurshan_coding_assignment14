import { render, screen } from '@testing-library/react';
import 'jest-styled-components';
import Button from './Button';

test('Button is visible', () => {
  render(<Button label="Click Me" />);
  expect(screen.getByText('Click Me')).toBeVisible();
});

test('Button background is grey when disabled', () => {
  const { container } = render(<Button label="Click Me" disabled={true} />);
  expect(container.firstChild).toHaveStyleRule('background-color', '#cccccc');
});
