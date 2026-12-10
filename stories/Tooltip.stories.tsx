import type { Meta, StoryObj } from '@storybook/react';

import { Button, Input, Tooltip } from '../src';
import { Row, tones } from './helpers';

const meta: Meta<typeof Tooltip> = {
  title: 'Components/Tooltip',
  component: Tooltip,
  args: {
    content: 'Runs on all nodes',
    children: <Button variant="bordered">Hover me</Button>,
  },
  // The tooltip opens upwards.
  decorators: [(Story) => <div style={{ paddingTop: 40 }}>{Story()}</div>],
};

export default meta;
type Story = StoryObj<typeof Tooltip>;

export const Playground: Story = {};

export const OnAField: Story = {
  render: () => (
    <Tooltip content="Letters, digits and hyphens">
      <Input aria-label="Host" placeholder="focus me" />
    </Tooltip>
  ),
};

export const Tones: Story = {
  render: () => (
    <Row>
      {tones.map((tone) => (
        <Tooltip key={tone} type={tone} content={tone}>
          <Button type={tone}>{tone}</Button>
        </Tooltip>
      ))}
    </Row>
  ),
};
