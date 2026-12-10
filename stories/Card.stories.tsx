import type { Meta, StoryObj } from '@storybook/react';

import { Badge, Button, Card, Skeleton } from '../src';
import { Column, Row, tones } from './helpers';

const meta: Meta<typeof Card> = {
  title: 'Components/Card',
  component: Card,
  args: {
    title: 'Node-07',
    children: 'Address 10.0.4.17, uptime 41d 06h.',
    style: { maxWidth: 520 },
  },
};

export default meta;
type Story = StoryObj<typeof Card>;

export const Playground: Story = {};

export const WithActions: Story = {
  args: {
    extra: <Badge dot>Online</Badge>,
    footer: (
      <>
        <Button variant="ghost">Details</Button>
        <Button>Start scan</Button>
      </>
    ),
  },
};

export const Loading: Story = {
  args: {
    title: 'Loading',
    type: 'secondary',
    children: (
      <Column>
        <Skeleton width="60%" type="secondary" />
        <Skeleton type="secondary" />
        <Skeleton width="80%" type="secondary" />
      </Column>
    ),
  },
};

export const Tones: Story = {
  render: () => (
    <Row>
      {tones.map((tone) => (
        <Card key={tone} type={tone} title={tone} style={{ width: 200 }}>
          Content
        </Card>
      ))}
    </Row>
  ),
};
