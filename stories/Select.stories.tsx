import type { Meta, StoryObj } from '@storybook/react';

import { Select } from '../src';
import { Column, Row, sizes, tones } from './helpers';

const options = [
  { value: 'full', label: 'Full scan' },
  { value: 'quick', label: 'Quick scan' },
  { value: 'deep', label: 'Deep scan' },
  { value: 'custom', label: 'Custom (locked)', disabled: true },
];

const meta: Meta<typeof Select> = {
  title: 'Components/Select',
  component: Select,
  args: { label: 'Scan', options, placeholder: 'Select...' },
  // Room for the open list in the docs page.
  decorators: [(Story) => <div style={{ minHeight: 200 }}>{Story()}</div>],
};

export default meta;
type Story = StoryObj<typeof Select>;

export const Playground: Story = {};

export const States: Story = {
  render: () => (
    <Row>
      <Select label="Empty" options={options} />
      <Select label="Selected" options={options} defaultValue="full" />
      <Select label="With hint" options={options} hint="Runs on all nodes" />
      <Select label="Error" options={options} error="Pick a scan type" />
      <Select label="Disabled" options={options} defaultValue="full" disabled />
    </Row>
  ),
};

export const Sizes: Story = {
  render: () => (
    <Row>
      {sizes.map((size) => (
        <Select key={size} size={size} label={size} options={options} />
      ))}
    </Row>
  ),
};

export const Tones: Story = {
  render: () => (
    <Column>
      {tones.map((tone) => (
        <Select
          key={tone}
          type={tone}
          label={tone}
          options={options}
          defaultValue="quick"
        />
      ))}
    </Column>
  ),
};
