import type { Meta, StoryObj } from '@storybook/react';

import { Button, Input } from '../src';
import { Column, Row, sizes, tones } from './helpers';

const meta: Meta<typeof Input> = {
  title: 'Components/Input',
  component: Input,
  args: {
    label: 'Host',
    placeholder: 'hostname',
    type: 'primary',
    size: 'medium',
    disabled: false,
  },
};

export default meta;
type Story = StoryObj<typeof Input>;

export const Playground: Story = {};

export const States: Story = {
  render: () => (
    <Row>
      <Input label="Empty" placeholder="hostname" />
      <Input label="Filled" defaultValue="node-07.local" />
      <Input label="With hint" hint="Lowercase only" />
      <Input
        label="Error"
        defaultValue="node 07"
        error="Spaces are not allowed"
      />
      <Input label="Disabled" defaultValue="node-07.local" disabled />
      <Input label="With prefix" prefix=">" placeholder="run command" />
    </Row>
  ),
};

export const Sizes: Story = {
  render: () => (
    <Row>
      {sizes.map((size) => (
        <Input key={size} size={size} label={size} placeholder={size} />
      ))}
    </Row>
  ),
};

export const Tones: Story = {
  render: () => (
    <Column>
      {tones.map((tone) => (
        <Input key={tone} type={tone} label={tone} defaultValue={tone} />
      ))}
    </Column>
  ),
};

export const WithButtons: Story = {
  render: () => (
    <Row>
      <Input aria-label="Search" placeholder="search nodes" />
      <Button>Search</Button>
      <Button variant="ghost">Reset</Button>
    </Row>
  ),
};
