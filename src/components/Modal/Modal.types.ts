import type { PropsWithChildren, ReactNode } from 'react';

import type { Tone } from '../../types/common';

export type ModalProps = PropsWithChildren<{
  open: boolean;
  /** Called on Escape, the close button and a press on the backdrop. */
  onClose: () => void;
  title?: ReactNode;
  footer?: ReactNode;
  type?: Tone;
  className?: string;
}>;
