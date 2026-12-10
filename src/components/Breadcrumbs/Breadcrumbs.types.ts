import type { MouseEvent, ReactNode } from 'react';

import type { Tone } from '../../types/common';

export type Crumb = {
  label: ReactNode;
  href?: string;
  onClick?: (event: MouseEvent<HTMLAnchorElement>) => void;
};

export type BreadcrumbsProps = {
  items: Crumb[];
  type?: Tone;
  className?: string;
};
