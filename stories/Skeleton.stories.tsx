import type { Meta, StoryObj } from '@storybook/react';

import { Skeleton } from '../src';
import { Column, tones } from './helpers';

const meta: Meta<typeof Skeleton> = {
  title: 'Components/Skeleton',
  component: Skeleton,
  args: { width: 320, height: 12 },
};

export default meta;
type Story = StoryObj<typeof Skeleton>;

export const Playground: Story = {};

export const Paragraph: Story = {
  render: () => (
    <Column style={{ width: 320 }}>
      <Skeleton width="60%" />
      <Skeleton />
      <Skeleton width="80%" />
    </Column>
  ),
};

export const Tones: Story = {
  render: () => (
    <Column style={{ width: 320 }}>
      {tones.map((tone) => (
        <Skeleton key={tone} type={tone} />
      ))}
    </Column>
  ),
};
