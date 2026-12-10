import type { Meta, StoryObj } from '@storybook/react';

import { Divider } from '../src';
import { Column, tones } from './helpers';

const meta: Meta<typeof Divider> = {
  title: 'Components/Divider',
  component: Divider,
  args: { children: 'Section' },
};

export default meta;
type Story = StoryObj<typeof Divider>;

export const Playground: Story = {};

export const PlainRule: Story = {
  args: { children: undefined },
};

export const Tones: Story = {
  render: () => (
    <Column style={{ alignItems: 'stretch' }}>
      {tones.map((tone) => (
        <Divider key={tone} type={tone}>
          {tone}
        </Divider>
      ))}
    </Column>
  ),
};
