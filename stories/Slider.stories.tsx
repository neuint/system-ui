import type { Meta, StoryObj } from '@storybook/react';

import { Button, Input, Slider } from '../src';
import { Column, Row, tones } from './helpers';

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

export const Sizes: Story = {
  render: () => (
    <Column>
      <Slider size="small" label="Small" defaultValue={30} />
      <Slider size="medium" label="Medium" defaultValue={50} />
      <Slider size="large" label="Large" defaultValue={70} />
    </Column>
  ),
};

// A slider is as tall as an input of its size, so a row of controls lines up.
export const InAForm: Story = {
  render: () => (
    <Row style={{ alignItems: 'flex-end' }}>
      <Input size="small" label="Space" defaultValue="4x4x3x3x2" />
      <Slider size="small" label="Angle, degrees" max={90} defaultValue={35} />
      <Button size="small">Apply</Button>
    </Row>
  ),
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
