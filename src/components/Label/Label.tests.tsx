import { render, screen } from '@testing-library/react';
import 'jest-styled-components';
import Label from './Label';

test('Label is visible', () => {
  render(<Label text="My Label" />);
  expect(screen.getByText('My Label')).toBeVisible();
});

test('Label background is grey when disabled', () => {
  const { container } = render(<Label text="My Label" disabled={true} />);
  expect(container.firstChild).toHaveStyleRule('background-color', '#cccccc');
});
