import type { Meta, StoryObj } from '@storybook/react';

import { Textarea } from '../src';
import { Row, tones } from './helpers';

const meta: Meta<typeof Textarea> = {
  title: 'Components/Textarea',
  component: Textarea,
  args: { label: 'Notes', placeholder: 'notes' },
};

export default meta;
type Story = StoryObj<typeof Textarea>;

export const Playground: Story = {};

export const States: Story = {
  render: () => (
    <Row>
      <Textarea label="Filled" defaultValue="Port 22 stays open." />
      <Textarea label="Error" error="Notes are required" />
      <Textarea label="Disabled" defaultValue="Read only" disabled />
    </Row>
  ),
};

export const Tones: Story = {
  render: () => (
    <Row>
      {tones.map((tone) => (
        <Textarea key={tone} type={tone} label={tone} defaultValue={tone} />
      ))}
    </Row>
  ),
};
