import type { ReactElement, ReactNode } from 'react';

import type { Tone } from '../../types/common';

export type TooltipProps = {
  content: ReactNode;
  /** A single focusable element. */
  children: ReactElement<{ 'aria-describedby'?: string }>;
  type?: Tone;
  className?: string;
};
