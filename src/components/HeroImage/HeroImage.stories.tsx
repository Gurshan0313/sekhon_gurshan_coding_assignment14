import type { Meta, StoryFn } from '@storybook/react';
import HeroImage from './HeroImage';
import { HeroImageProps } from './HeroImage.types';

export default {
  title: 'Components/HeroImage',
  component: HeroImage,
  argTypes: {
    imageUrl: { control: 'text' },
    heading: { control: 'text' },
    disabled: { control: 'boolean' },
  },
} as Meta<HeroImageProps>;

const Template: StoryFn<HeroImageProps> = (args) => <HeroImage {...args} />;

export const Default = Template.bind({});
Default.args = {
  imageUrl: 'https://via.placeholder.com/1200x400',
  heading: 'Welcome',
  disabled: false,
};

export const Disabled = Template.bind({});
Disabled.args = { heading: 'Welcome', disabled: true };
