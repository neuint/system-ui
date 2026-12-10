import type { Meta, StoryObj } from '@storybook/react';

import { Menu } from '../src';
import { Row, tones } from './helpers';

const items = [
  { label: 'Open', shortcut: 'O' },
  { label: 'Duplicate', shortcut: 'D' },
  { label: 'Export', shortcut: 'E', disabled: true },
  { separator: true as const },
  { label: 'Delete', shortcut: 'Del', type: 'danger' as const },
];

const meta: Meta<typeof Menu> = {
  title: 'Components/Menu',
  component: Menu,
  args: { label: 'Actions', items },
  // Room for the open list in the docs page.
  decorators: [(Story) => <div style={{ minHeight: 190 }}>{Story()}</div>],
};

export default meta;
type Story = StoryObj<typeof Menu>;

export const Playground: Story = {};

export const GhostTrigger: Story = {
  args: { variant: 'ghost', label: 'More...' },
};

export const Disabled: Story = {
  args: { disabled: true },
};

export const Tones: Story = {
  render: () => (
    <Row>
      {tones.map((tone) => (
        <Menu key={tone} type={tone} label={tone} items={items} />
      ))}
    </Row>
  ),
};
