import type { ElementType, HTMLAttributes } from 'react';

import type { Tone } from '../../types/common';

export type TextProps = HTMLAttributes<HTMLElement> & {
  variant?: 'body' | 'title' | 'heading' | 'caption' | 'code';
  type?: Tone;
  /** Types plain string content in when it first comes on screen. */
  typing?: boolean;
  as?: ElementType;
};
