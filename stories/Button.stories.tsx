import type { Meta, StoryObj } from '@storybook/react';

import { Button } from '../src';
import { Column, Row, sizes, tones } from './helpers';

const variants = ['solid', 'bordered', 'ghost'] as const;

const meta: Meta<typeof Button> = {
  title: 'Components/Button',
  component: Button,
  args: {
    children: 'Click me!',
    variant: 'solid',
    type: 'primary',
    size: 'medium',
    disabled: false,
    loading: false,
  },
};

export default meta;
type Story = StoryObj<typeof Button>;

export const Playground: Story = {};

export const Variants: Story = {
  render: () => (
    <Row>
      {variants.map((variant) => (
        <Button key={variant} variant={variant}>
          {variant}
        </Button>
      ))}
    </Row>
  ),
};

export const Tones: Story = {
  render: () => (
    <Column>
      {variants.map((variant) => (
        <Row key={variant}>
          {tones.map((tone) => (
            <Button key={tone} type={tone} variant={variant}>
              {tone}
            </Button>
          ))}
        </Row>
      ))}
    </Column>
  ),
};

export const Sizes: Story = {
  render: () => (
    <Row>
      {sizes.map((size) => (
        <Button key={size} size={size}>
          {size}
        </Button>
      ))}
    </Row>
  ),
};

export const Disabled: Story = {
  render: () => (
    <Row>
      {variants.map((variant) => (
        <Button key={variant} variant={variant} disabled>
          {variant}
        </Button>
      ))}
    </Row>
  ),
};

export const Loading: Story = {
  args: { loading: true, children: 'Scanning' },
};
