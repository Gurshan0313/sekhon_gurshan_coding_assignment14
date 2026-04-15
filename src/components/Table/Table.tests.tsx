import { render, screen } from '@testing-library/react';
import 'jest-styled-components';
import Table, { TableCell } from './Table';

test('Table is visible', () => {
  render(
    <Table>
      <tbody>
        <tr>
          <TableCell>Data</TableCell>
        </tr>
      </tbody>
    </Table>
  );
  expect(screen.getByText('Data')).toBeVisible();
});

test('Table background is grey when disabled', () => {
  const { container } = render(<Table disabled={true} />);
  expect(container.firstChild).toHaveStyleRule('background-color', '#cccccc');
});
