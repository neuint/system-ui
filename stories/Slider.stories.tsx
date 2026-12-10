import type { Meta, StoryObj } from '@storybook/react';

import { Slider } from '../src';
import { Column, tones } from './helpers';

const meta: Meta<typeof Slider> = {
  title: 'Components/Slider',
  component: Slider,
  args: { label: 'Depth', defaultValue: 40, min: 0, max: 100, step: 1 },
};

export default meta;
type Story = StoryObj<typeof Slider>;

export const Playground: Story = {};

export const Stepped: Story = {
  args: { label: 'Threads', min: 1, max: 16, step: 1, defaultValue: 4 },
};

export const Disabled: Story = {
  args: { disabled: true, defaultValue: 20 },
};

export const Tones: Story = {
  render: () => (
    <Column>
      {tones.map((tone, index) => (
        <Slider
          key={tone}
          type={tone}
          label={tone}
          defaultValue={(index + 1) * 18}
        />
      ))}
    </Column>
  ),
};
