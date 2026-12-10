import type { ReactNode } from 'react';

import type { Option, Tone } from '../../types/common';

export type RadioGroupProps = {
  options: Option[];
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  label?: ReactNode;
  name?: string;
  disabled?: boolean;
  type?: Tone;
  className?: string;
};
