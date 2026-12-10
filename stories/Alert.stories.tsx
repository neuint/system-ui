import type { Meta, StoryObj } from '@storybook/react';

import { Alert } from '../src';
import { Column, tones } from './helpers';

const meta: Meta<typeof Alert> = {
  title: 'Components/Alert',
  component: Alert,
  args: {
    title: 'Scan queued',
    children: 'Starts when node-07 comes back online.',
    type: 'highlight',
  },
};

export default meta;
type Story = StoryObj<typeof Alert>;

export const Playground: Story = {};

export const Tones: Story = {
  render: () => (
    <Column style={{ maxWidth: 520 }}>
      {tones.map((tone) => (
        <Alert key={tone} type={tone} title={tone}>
          Packet loss above 4% for the last 10 minutes.
        </Alert>
      ))}
    </Column>
  ),
};

export const Dismissible: Story = {
  args: { onClose: () => {} },
};

export const TitleOnly: Story = {
  args: { title: 'Changes applied', children: undefined, type: 'primary' },
};
