import type { Meta, StoryObj } from '@storybook/react';

import { Checkbox } from '../src';
import { Column, tones } from './helpers';

const meta: Meta<typeof Checkbox> = {
  title: 'Components/Checkbox',
  component: Checkbox,
  args: { children: 'Scan all ports' },
};

export default meta;
type Story = StoryObj<typeof Checkbox>;

export const Playground: Story = {};

export const States: Story = {
  render: () => (
    <Column>
      <Checkbox>Unchecked</Checkbox>
      <Checkbox defaultChecked>Checked</Checkbox>
      <Checkbox indeterminate>Indeterminate</Checkbox>
      <Checkbox disabled>Disabled</Checkbox>
      <Checkbox disabled defaultChecked>
        Disabled and checked
      </Checkbox>
    </Column>
  ),
};

export const Tones: Story = {
  render: () => (
    <Column>
      {tones.map((tone) => (
        <Checkbox key={tone} type={tone} defaultChecked>
          {tone}
        </Checkbox>
      ))}
    </Column>
  ),
};
