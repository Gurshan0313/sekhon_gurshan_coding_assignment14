import type { Meta, StoryFn } from '@storybook/react';
import Text from './Text';
import { TextProps } from './Text.types';

export default {
  title: 'Components/Text',
  component: Text,
  argTypes: {
    content: { control: 'text' },
    fontSize: { control: 'text' },
    disabled: { control: 'boolean' },
  },
} as Meta<TextProps>;

const Template: StoryFn<TextProps> = (args) => <Text {...args} />;

export const Default = Template.bind({});
Default.args = { content: 'Hello World', fontSize: '1rem', disabled: false };

export const Disabled = Template.bind({});
Disabled.args = { content: 'Hello World', disabled: true };
