import type { ReactNode } from 'react';

import type { Tone } from '../../types/common';

export type AccordionItem = {
  id: string;
  title: ReactNode;
  content: ReactNode;
  defaultOpen?: boolean;
};

export type AccordionProps = {
  items: AccordionItem[];
  type?: Tone;
  className?: string;
};
