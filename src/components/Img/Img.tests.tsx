import { render } from '@testing-library/react';
import 'jest-styled-components';
import Img from './Img';

test('Img is visible', () => {
  const { container } = render(<Img alt="test" />);
  expect(container.firstChild).toBeVisible();
});

test('Img background is grey when disabled', () => {
  const { container } = render(<Img disabled={true} />);
  expect(container.firstChild).toHaveStyleRule('background-color', '#cccccc');
});
