import { render } from '@testing-library/react';
import 'jest-styled-components';
import Dropdown from './Dropdown';

test('Dropdown is visible', () => {
  const { container } = render(<Dropdown options={['A', 'B']} />);
  expect(container.firstChild).toBeVisible();
});

test('Dropdown background is grey when disabled', () => {
  const { container } = render(<Dropdown disabled={true} />);
  expect(container.firstChild).toHaveStyleRule('background-color', '#cccccc');
});
