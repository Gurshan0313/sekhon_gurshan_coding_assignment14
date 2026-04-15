import type { Meta, StoryFn } from '@storybook/react';
import Label from './Label';
import { LabelProps } from './Label.types';

export default {
  title: 'Components/Label',
  component: Label,
  argTypes: {
    text: { control: 'text' },
    color: { control: 'color' },
    disabled: { control: 'boolean' },
  },
} as Meta<LabelProps>;

const Template: StoryFn<LabelProps> = (args) => <Label {...args} />;

export const Default = Template.bind({});
Default.args = { text: 'My Label', color: '#000000', disabled: false };

export const Disabled = Template.bind({});
Disabled.args = { text: 'My Label', disabled: true };
