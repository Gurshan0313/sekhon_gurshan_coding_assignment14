import { render, screen } from '@testing-library/react';
import 'jest-styled-components';
import RadioButton from './RadioButton';

test('RadioButton is visible', () => {
  render(<RadioButton label="Select me" />);
  expect(screen.getByText('Select me')).toBeVisible();
});

test('RadioButton background is grey when disabled', () => {
  const { container } = render(
    <RadioButton label="Select me" disabled={true} />
  );
  expect(container.firstChild).toHaveStyleRule('background-color', '#cccccc');
});
