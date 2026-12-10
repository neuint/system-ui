import type { PropsWithChildren, ReactNode } from 'react';

import type { Tone } from '../../types/common';

export type FieldMessageProps = {
  label?: ReactNode;
  hint?: ReactNode;
  error?: ReactNode;
};

export type FieldProps = PropsWithChildren<
  FieldMessageProps & {
    id: string;
    className?: string;
    type?: Tone;
  }
>;
