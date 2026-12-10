import type { AnchorHTMLAttributes } from 'react';

import type { Tone } from '../../types/common';

export type LinkProps = Omit<
  AnchorHTMLAttributes<HTMLAnchorElement>,
  'type'
> & {
  type?: Tone;
};
