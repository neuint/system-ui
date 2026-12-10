import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';

import { Button, Toast, type ToastProps } from '../src';
import { Column, tones } from './helpers';

// The toast asks to be closed; the caller removes it.
const Demo = (props: ToastProps) => {
  const [open, setOpen] = useState(false);
  return (
    <Column style={{ minHeight: 110 }}>
      <Button
        variant="bordered"
        type={props.type}
        onClick={() => setOpen(true)}
      >
        Show toast
      </Button>
      {open && <Toast {...props} onClose={() => setOpen(false)} />}
    </Column>
  );
};

const meta: Meta<typeof Toast> = {
  title: 'Components/Toast',
  component: Toast,
  args: {
    title: 'Saved',
    children: 'Profile written to disk.',
    duration: 4000,
  },
};

export default meta;
type Story = StoryObj<typeof Toast>;

export const Playground: Story = {
  render: (args) => <Demo {...args} />,
};

export const Persistent: Story = {
  args: { duration: 0, title: 'Signal degraded', type: 'warning' },
};

export const Tones: Story = {
  render: () => (
    <Column>
      {tones.map((tone) => (
        <Toast key={tone} type={tone} title={tone} duration={0}>
          Profile written to disk.
        </Toast>
      ))}
    </Column>
  ),
};
