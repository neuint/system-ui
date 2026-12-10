import type { Meta, StoryObj } from '@storybook/react';

import { Button, Spinner, Text } from '../src';
import { Row, tones } from './helpers';

const meta: Meta<typeof Spinner> = {
  title: 'Components/Spinner',
  component: Spinner,
  args: { label: 'Loading' },
};

export default meta;
type Story = StoryObj<typeof Spinner>;

export const Playground: Story = {};

// The spinner takes the colour of the text around it.
export const Tones: Story = {
  render: () => (
    <Row>
      {tones.map((tone) => (
        <Text key={tone} type={tone} typing={false}>
          <Spinner /> {tone}
        </Text>
      ))}
    </Row>
  ),
};

export const InButton: Story = {
  render: () => <Button loading>Scanning</Button>,
};
