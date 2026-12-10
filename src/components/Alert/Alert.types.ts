import type { HTMLAttributes, ReactNode } from 'react';

import type { Tone } from '../../types/common';

export type AlertProps = Omit<HTMLAttributes<HTMLDivElement>, 'title'> & {
  title?: ReactNode;
  type?: Tone;
  /** Shows a close button when set. */
  onClose?: () => void;
};
