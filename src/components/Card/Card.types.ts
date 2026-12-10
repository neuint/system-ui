import type { HTMLAttributes, ReactNode } from 'react';

import type { Tone } from '../../types/common';

export type CardProps = Omit<HTMLAttributes<HTMLDivElement>, 'title'> & {
  title?: ReactNode;
  /** Shown at the right of the header. */
  extra?: ReactNode;
  footer?: ReactNode;
  type?: Tone;
};
