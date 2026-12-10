import type { HTMLAttributes } from 'react';

import type { Tone } from '../../types/common';

export type BadgeProps = HTMLAttributes<HTMLSpanElement> & {
  type?: Tone;
  variant?: 'bordered' | 'solid';
  dot?: boolean;
  /** Blinking dot; implies `dot`. */
  live?: boolean;
};
