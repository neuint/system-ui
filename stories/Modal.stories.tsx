import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';

import { Button, Input, Modal, type ModalProps, type Tone } from '../src';
import { Row, tones } from './helpers';

// A modal is controlled, so each example opens it from a button.
const Demo = ({
  trigger = 'Open modal',
  ...props
}: Partial<ModalProps> & { trigger?: string }) => {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  const type: Tone = props.type ?? 'primary';

  return (
    <>
      <Button type={type} onClick={() => setOpen(true)}>
        {trigger}
      </Button>
      <Modal
        title="Delete scan"
        footer={
          <>
            <Button variant="ghost" type="secondary" onClick={close}>
              Cancel
            </Button>
            <Button type={type} onClick={close}>
              Confirm
            </Button>
          </>
        }
        {...props}
        open={open}
        onClose={close}
      >
        {props.children ??
          'Scan #042 and its 318 findings will be removed. This cannot be undone.'}
      </Modal>
    </>
  );
};

const meta: Meta<typeof Modal> = {
  title: 'Components/Modal',
  component: Modal,
  args: { title: 'Delete scan', type: 'danger' },
};

export default meta;
type Story = StoryObj<typeof Modal>;

export const Playground: Story = {
  render: ({ open: _open, onClose: _onClose, ...args }) => <Demo {...args} />,
};

export const Form: Story = {
  render: () => (
    <Demo trigger="Rename node" title="Rename node">
      <Input label="Name" defaultValue="node-07" />
    </Demo>
  ),
};

export const WithoutFooter: Story = {
  render: () => (
    <Demo trigger="Show details" title="Details" footer={null}>
      Uptime 41d 06h.
    </Demo>
  ),
};

export const Tones: Story = {
  render: () => (
    <Row>
      {tones.map((tone) => (
        <Demo key={tone} type={tone} trigger={tone} title={tone} />
      ))}
    </Row>
  ),
};
