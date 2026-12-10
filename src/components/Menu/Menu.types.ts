import type { ReactNode } from 'react';

import type { Tone } from '../../types/common';
import type { ButtonProps } from '../Button/Button.types';

export type MenuItem =
  | {
      label: ReactNode;
      onSelect?: () => void;
      shortcut?: string;
      disabled?: boolean;
      type?: Tone;
    }
  | { separator: true };

export type MenuProps = {
  /** Content of the trigger button. */
  label: ReactNode;
  items: MenuItem[];
  className?: string;
  type?: Tone;
  variant?: ButtonProps['variant'];
  size?: ButtonProps['size'];
  disabled?: boolean;
};
