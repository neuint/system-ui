import type { InputHTMLAttributes, ReactNode } from 'react';

import type { Size, Tone } from '../../types/common';
import type { FieldMessageProps } from '../Field/Field.types';

export type InputProps = Omit<
  InputHTMLAttributes<HTMLInputElement>,
  'onChange' | 'size' | 'type' | 'prefix'
> &
  FieldMessageProps & {
    onChange?: (value: string) => void;
    size?: Size;
    /** Colour tone. Use `inputType` for the native input type. */
    type?: Tone;
    inputType?: InputHTMLAttributes<HTMLInputElement>['type'];
    prefix?: ReactNode;
  };
