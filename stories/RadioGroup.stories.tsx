import type { Meta, StoryObj } from '@storybook/react';

import { RadioGroup } from '../src';
import { Row, tones } from './helpers';

const options = [
  { value: 'quick', label: 'Quick scan' },
  { value: 'full', label: 'Full scan' },
  { value: 'custom', label: 'Custom (locked)', disabled: true },
];

const meta: Meta<typeof RadioGroup> = {
  title: 'Components/RadioGroup',
  component: RadioGroup,
  args: { label: 'Mode', options, defaultValue: 'quick' },
};

export default meta;
type Story = StoryObj<typeof RadioGroup>;

export const Playground: Story = {};

export const Disabled: Story = {
  args: { disabled: true },
};

export const Tones: Story = {
  render: () => (
    <Row>
      {tones.map((tone) => (
        <RadioGroup
          key={tone}
          type={tone}
          label={tone}
          options={options}
          defaultValue="full"
        />
      ))}
    </Row>
  ),
};
