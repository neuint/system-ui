import type { PropsWithChildren } from 'react';

import type { Tone } from '../../types/common';

export type DividerProps = PropsWithChildren<{
  type?: Tone;
  className?: string;
}>;
