import type { Meta, StoryFn } from '@storybook/react';
import Table, { TableHeader, TableRow, TableCell, TableFooter } from './Table';
import { TableProps } from './Table.types';

export default {
  title: 'Components/Table',
  component: Table,
  argTypes: { disabled: { control: 'boolean' } },
} as Meta<TableProps>;

const Template: StoryFn<TableProps> = (args) => (
  <Table {...args}>
    <thead>
      <TableRow disabled={args.disabled}>
        <TableHeader disabled={args.disabled}>Name</TableHeader>
        <TableHeader disabled={args.disabled}>Age</TableHeader>
      </TableRow>
    </thead>
    <tbody>
      <TableRow disabled={args.disabled}>
        <TableCell disabled={args.disabled}>John</TableCell>
        <TableCell disabled={args.disabled}>30</TableCell>
      </TableRow>
    </tbody>
    <TableFooter disabled={args.disabled}>Footer</TableFooter>
  </Table>
);

export const Default = Template.bind({});
Default.args = { disabled: false };

export const Disabled = Template.bind({});
Disabled.args = { disabled: true };
