import type { Meta, StoryObj } from '@storybook/react';

import { Block, Button, ButtonGroup, Text } from '../src';
import { Column } from './helpers';

const meta: Meta<typeof Block> = {
  title: 'Components/Block',
  component: Block,
};

export default meta;
type Story = StoryObj<typeof Block>;

export const Default: Story = {
  render: () => (
    <Block style={{ padding: 30 }}>
      <Column>
        <ButtonGroup>
          <Button type="primary">Apply changes</Button>
          <Button variant="ghost" type="primary">
            Cancel
          </Button>
        </ButtonGroup>
        <ButtonGroup>
          <Button type="danger">Delete scan</Button>
          <Button variant="ghost" type="danger">
            Cancel
          </Button>
        </ButtonGroup>
        <ButtonGroup>
          <Button type="warning">Stop scanning</Button>
          <Button variant="ghost" type="warning">
            Cancel
          </Button>
        </ButtonGroup>
        <ButtonGroup>
          <Button type="highlight">Start scan</Button>
          <Button variant="ghost" type="highlight">
            Cancel
          </Button>
        </ButtonGroup>
      </Column>
    </Block>
  ),
};

export const ScanlineOverlay: Story = {
  render: () => (
    <Block style={{ padding: 30, height: 160 }}>
      <Text typing={false}>
        Block lays a CRT scanline texture over whatever is inside it. Clicks
        pass through.
      </Text>
    </Block>
  ),
};
