import { render, screen } from '@testing-library/react';
import 'jest-styled-components';
import Card from './Card';

test('Card is visible', () => {
  render(<Card title="My Card" />);
  expect(screen.getByText('My Card')).toBeVisible();
});

test('Card background is grey when disabled', () => {
  const { container } = render(<Card disabled={true} />);
  expect(container.firstChild).toHaveStyleRule('background-color', '#cccccc');
});
