import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';

import { Pagination, type Tone } from '../src';
import { Column, tones } from './helpers';

const Demo = ({
  initial = 1,
  total,
  type,
}: {
  initial?: number;
  total: number;
  type?: Tone;
}) => {
  const [page, setPage] = useState(initial);
  return (
    <Pagination page={page} total={total} type={type} onChange={setPage} />
  );
};

const meta: Meta<typeof Pagination> = {
  title: 'Components/Pagination',
  component: Pagination,
  args: { total: 12, page: 2 },
};

export default meta;
type Story = StoryObj<typeof Pagination>;

export const Playground: Story = {
  render: (args) => (
    <Demo
      key={args.page}
      initial={args.page}
      total={args.total}
      type={args.type}
    />
  ),
};

export const MiddlePage: Story = {
  render: () => <Demo initial={6} total={12} />,
};

export const FewPages: Story = {
  render: () => <Demo total={3} />,
};

export const Tones: Story = {
  render: () => (
    <Column>
      {tones.map((tone) => (
        <Demo key={tone} type={tone} initial={2} total={5} />
      ))}
    </Column>
  ),
};
