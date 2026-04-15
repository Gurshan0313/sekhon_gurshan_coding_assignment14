import { render, screen } from '@testing-library/react';
import 'jest-styled-components';
import HeroImage from './HeroImage';

test('HeroImage heading is visible', () => {
  render(<HeroImage heading="Welcome" />);
  expect(screen.getByText('Welcome')).toBeVisible();
});

test('HeroImage background is grey when disabled', () => {
  const { container } = render(<HeroImage disabled={true} />);
  expect(container.firstChild).toHaveStyleRule('background-color', '#cccccc');
});
