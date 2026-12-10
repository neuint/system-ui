import type { Meta, StoryObj } from '@storybook/react';

import { Breadcrumbs } from '../src';
import { Column, tones } from './helpers';

const items = [
  { label: 'root' },
  { label: 'nodes' },
  { label: 'node-07' },
  { label: 'scan-042' },
];

const meta: Meta<typeof Breadcrumbs> = {
  title: 'Components/Breadcrumbs',
  component: Breadcrumbs,
  args: { items },
};

export default meta;
type Story = StoryObj<typeof Breadcrumbs>;

export const Playground: Story = {};

export const TwoLevels: Story = {
  args: { items: [{ label: 'root' }, { label: 'nodes' }] },
};

export const Tones: Story = {
  render: () => (
    <Column>
      {tones.map((tone) => (
        <Breadcrumbs key={tone} type={tone} items={items} />
      ))}
    </Column>
  ),
};
