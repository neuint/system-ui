import type { Meta, StoryObj } from '@storybook/react';

import { Link, Text } from '../src';
import { Row, tones } from './helpers';

const meta: Meta<typeof Link> = {
  title: 'Components/Link',
  component: Link,
  args: { children: 'scan report', href: '#report' },
};

export default meta;
type Story = StoryObj<typeof Link>;

export const Playground: Story = {};

export const InText: Story = {
  render: () => (
    <Text typing={false}>
      See the <Link href="#report">scan report</Link> for details.
    </Text>
  ),
};

export const Tones: Story = {
  render: () => (
    <Row>
      {tones.map((tone) => (
        <Link key={tone} type={tone} href="#tone">
          {tone}
        </Link>
      ))}
    </Row>
  ),
};
