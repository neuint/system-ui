import type { Meta, StoryObj } from '@storybook/react';

import { Button, ButtonGroup } from '../src';

const meta: Meta<typeof ButtonGroup> = {
  title: 'Components/ButtonGroup',
  component: ButtonGroup,
};

export default meta;
type Story = StoryObj<typeof ButtonGroup>;

export const Default: Story = {
  render: () => (
    <ButtonGroup>
      <Button>Apply changes</Button>
      <Button variant="ghost">Cancel</Button>
    </ButtonGroup>
  ),
};

export const Destructive: Story = {
  render: () => (
    <ButtonGroup>
      <Button type="danger">Delete scan</Button>
      <Button variant="ghost" type="danger">
        Cancel
      </Button>
    </ButtonGroup>
  ),
};

export const Toolbar: Story = {
  render: () => (
    <ButtonGroup>
      <Button variant="bordered">Scan</Button>
      <Button variant="bordered">Export</Button>
      <Button variant="bordered" disabled>
        Archive
      </Button>
    </ButtonGroup>
  ),
};
