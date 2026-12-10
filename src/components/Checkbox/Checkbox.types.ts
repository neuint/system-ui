import type { InputHTMLAttributes } from 'react';

import type { Tone } from '../../types/common';

export type CheckboxProps = Omit<
  InputHTMLAttributes<HTMLInputElement>,
  'type' | 'onChange'
> & {
  type?: Tone;
  indeterminate?: boolean;
  onChange?: (checked: boolean) => void;
};
