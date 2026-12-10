import type { Meta, StoryObj } from '@storybook/react';

import { Switch } from '../src';
import { Column, tones } from './helpers';

const meta: Meta<typeof Switch> = {
  title: 'Components/Switch',
  component: Switch,
  args: { children: 'Auto-refresh' },
};

export default meta;
type Story = StoryObj<typeof Switch>;

export const Playground: Story = {};

// Without a label the switch shows ON or OFF.
export const StateText: Story = {
  render: () => (
    <Column>
      <Switch aria-label="Power" />
      <Switch aria-label="Backup power" defaultChecked />
    </Column>
  ),
};

export const Disabled: Story = {
  render: () => (
    <Column>
      <Switch disabled>Disabled</Switch>
      <Switch disabled defaultChecked>
        Disabled and on
      </Switch>
    </Column>
  ),
};

export const Tones: Story = {
  render: () => (
    <Column>
      {tones.map((tone) => (
        <Switch key={tone} type={tone} defaultChecked>
          {tone}
        </Switch>
      ))}
    </Column>
  ),
};
