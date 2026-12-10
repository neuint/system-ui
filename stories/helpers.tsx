import type { CSSProperties, PropsWithChildren } from 'react';

import type { Size, Tone } from '../src';

export const tones: Tone[] = [
  'primary',
  'highlight',
  'secondary',
  'warning',
  'danger',
];

export const sizes: Size[] = ['small', 'medium', 'large'];

type LayoutProps = PropsWithChildren<{ style?: CSSProperties }>;

export const Row = ({ children, style }: LayoutProps) => (
  <div
    style={{
      display: 'flex',
      flexWrap: 'wrap',
      gap: 24,
      alignItems: 'flex-start',
      ...style,
    }}
  >
    {children}
  </div>
);

export const Column = ({ children, style }: LayoutProps) => (
  <Row
    style={{ flexDirection: 'column', flexWrap: 'nowrap', gap: 16, ...style }}
  >
    {children}
  </Row>
);
