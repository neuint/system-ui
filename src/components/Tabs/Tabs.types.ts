import type { ReactNode } from 'react';

import type { Tone } from '../../types/common';

export type TabItem = {
  id: string;
  label: ReactNode;
  content?: ReactNode;
  disabled?: boolean;
};

export type TabsProps = {
  items: TabItem[];
  value?: string;
  defaultValue?: string;
  onChange?: (id: string) => void;
  type?: Tone;
  className?: string;
  'aria-label'?: string;
};
