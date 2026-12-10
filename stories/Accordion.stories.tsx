import type { Meta, StoryObj } from '@storybook/react';

import { Accordion } from '../src';
import { Column, tones } from './helpers';

const items = [
  {
    id: 'network',
    title: 'Network',
    content: 'Ports 22, 80 and 443 are open. Everything else is filtered.',
    defaultOpen: true,
  },
  { id: 'storage', title: 'Storage', content: 'Two volumes, 61% used.' },
  { id: 'firmware', title: 'Firmware', content: 'Version 2.4.1, up to date.' },
];

const meta: Meta<typeof Accordion> = {
  title: 'Components/Accordion',
  component: Accordion,
  args: { items },
};

export default meta;
type Story = StoryObj<typeof Accordion>;

export const Playground: Story = {};

export const AllClosed: Story = {
  args: { items: items.map((item) => ({ ...item, defaultOpen: false })) },
};

export const Tones: Story = {
  render: () => (
    <Column style={{ maxWidth: 520 }}>
      {tones.map((tone) => (
        <Accordion
          key={tone}
          type={tone}
          items={[{ id: tone, title: tone, content: 'Content' }]}
        />
      ))}
    </Column>
  ),
};
