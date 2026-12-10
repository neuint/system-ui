import type { Meta, StoryObj } from '@storybook/react';

import { Tabs } from '../src';
import { Column, tones } from './helpers';

const items = [
  { id: 'overview', label: 'Overview', content: 'Node health and uptime.' },
  { id: 'findings', label: 'Findings', content: '318 findings, 4 critical.' },
  { id: 'logs', label: 'Logs', content: 'Last entry 12 min ago.' },
  { id: 'archive', label: 'Archive', disabled: true },
];

const meta: Meta<typeof Tabs> = {
  title: 'Components/Tabs',
  component: Tabs,
  args: { items },
};

export default meta;
type Story = StoryObj<typeof Tabs>;

export const Playground: Story = {};

export const SecondTabOpen: Story = {
  args: { defaultValue: 'findings' },
};

export const Tones: Story = {
  render: () => (
    <Column>
      {tones.map((tone) => (
        <Tabs key={tone} type={tone} items={items} />
      ))}
    </Column>
  ),
};
