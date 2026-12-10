import type { Meta, StoryObj } from '@storybook/react';

import { Progress } from '../src';
import { Column, tones } from './helpers';

const meta: Meta<typeof Progress> = {
  title: 'Components/Progress',
  component: Progress,
  args: { label: 'Scanning', value: 62 },
  argTypes: { value: { control: { type: 'range', min: 0, max: 100 } } },
};

export default meta;
type Story = StoryObj<typeof Progress>;

export const Playground: Story = {};

export const Indeterminate: Story = {
  args: { label: 'Connecting', value: undefined },
};

export const Failed: Story = {
  args: { label: 'Aborted', value: 31, type: 'danger' },
};

export const Tones: Story = {
  render: () => (
    <Column>
      {tones.map((tone, index) => (
        <Progress
          key={tone}
          type={tone}
          label={tone}
          value={(index + 1) * 20}
        />
      ))}
    </Column>
  ),
};
