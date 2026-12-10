import type { Meta, StoryObj } from '@storybook/react';

import { Badge } from '../src';
import { Row, tones } from './helpers';

const meta: Meta<typeof Badge> = {
  title: 'Components/Badge',
  component: Badge,
  args: { children: 'Online' },
};

export default meta;
type Story = StoryObj<typeof Badge>;

export const Playground: Story = {};

export const Tones: Story = {
  render: () => (
    <Row>
      {tones.map((tone) => (
        <Badge key={tone} type={tone}>
          {tone}
        </Badge>
      ))}
    </Row>
  ),
};

export const Solid: Story = {
  args: { variant: 'solid', children: 'v2.4.1' },
};

export const Status: Story = {
  render: () => (
    <Row>
      <Badge type="highlight" live>
        Scanning
      </Badge>
      <Badge dot>Online</Badge>
      <Badge type="danger" live>
        Alarm
      </Badge>
    </Row>
  ),
};
