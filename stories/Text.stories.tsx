import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';

import { Button, Text } from '../src';
import { Column, Row, tones } from './helpers';

const paragraph =
  'Three ports are open and everything else is filtered. The last full scan finished two hours ago and found 318 items, 4 of them critical.';

const variants = ['title', 'heading', 'body', 'caption', 'code'] as const;

// Remounting types the text again.
const Replay = () => {
  const [run, setRun] = useState(0);
  return (
    <Column>
      <Text key={run}>{paragraph}</Text>
      <Button variant="ghost" size="small" onClick={() => setRun(run + 1)}>
        Replay typing
      </Button>
    </Column>
  );
};

const meta: Meta<typeof Text> = {
  title: 'Components/Text',
  component: Text,
  args: { children: paragraph, typing: true, variant: 'body' },
};

export default meta;
type Story = StoryObj<typeof Text>;

export const Playground: Story = {};

export const Typing: Story = { render: () => <Replay /> };

export const TypingDisabled: Story = {
  args: { typing: false },
};

export const Variants: Story = {
  render: () => (
    <Column>
      {variants.map((variant) => (
        <Text key={variant} variant={variant}>
          {`${variant}: perimeter scan complete`}
        </Text>
      ))}
    </Column>
  ),
};

export const Tones: Story = {
  render: () => (
    <Row>
      {tones.map((tone) => (
        <Text key={tone} type={tone}>
          {tone}
        </Text>
      ))}
    </Row>
  ),
};
