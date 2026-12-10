import type { ButtonHTMLAttributes } from 'react';

import type { Size, Tone } from '../../types/common';

export type ButtonProps = Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  'type'
> & {
  size?: Size;
  variant?: 'solid' | 'bordered' | 'ghost';
  /** Colour tone. Use `htmlType` for the native button type. */
  type?: Tone;
  htmlType?: 'button' | 'submit' | 'reset';
  loading?: boolean;
};
