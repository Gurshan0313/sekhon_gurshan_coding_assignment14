import React from 'react';
import styled from 'styled-components';
import {
  TableProps,
  TableHeaderProps,
  TableRowProps,
  TableCellProps,
  TableFooterProps,
} from './Table.types';

const StyledTable = styled.table<TableProps>`
  width: 100%;
  border-collapse: collapse;
  background-color: ${({ disabled }) => (disabled ? '#cccccc' : 'white')};
  cursor: ${({ disabled }) => (disabled ? 'not-allowed' : 'default')};
`;

const StyledTh = styled.th<TableHeaderProps>`
  background-color: ${({ disabled }) => (disabled ? '#cccccc' : '#007bff')};
  color: ${({ disabled }) => (disabled ? '#666' : 'white')};
  padding: 10px;
  text-align: left;
`;

const StyledTr = styled.tr<TableRowProps>`
  background-color: ${({ disabled }) => (disabled ? '#cccccc' : 'transparent')};
`;

const StyledTd = styled.td<TableCellProps>`
  padding: 10px;
  border: 1px solid #ddd;
  color: ${({ disabled }) => (disabled ? '#aaa' : '#000')};
`;

const StyledTfoot = styled.tfoot<TableFooterProps>`
  background-color: ${({ disabled }) => (disabled ? '#cccccc' : '#f5f5f5')};
`;

export const TableHeader = ({ disabled, children }: TableHeaderProps) => (
  <StyledTh disabled={disabled}>{children}</StyledTh>
);
export const TableRow = ({ disabled, children }: TableRowProps) => (
  <StyledTr disabled={disabled}>{children}</StyledTr>
);
export const TableCell = ({ disabled, children }: TableCellProps) => (
  <StyledTd disabled={disabled}>{children}</StyledTd>
);
export const TableFooter = ({ disabled, children }: TableFooterProps) => (
  <StyledTfoot disabled={disabled}>
    <tr>
      <td>{children}</td>
    </tr>
  </StyledTfoot>
);

const Table = ({
  disabled = false,
  children,
}: TableProps & { children?: React.ReactNode }) => {
  return <StyledTable disabled={disabled}>{children}</StyledTable>;
};

export default Table;
