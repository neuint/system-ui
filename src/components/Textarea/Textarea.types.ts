import type { TextareaHTMLAttributes } from 'react';

import type { Tone } from '../../types/common';
import type { FieldMessageProps } from '../Field/Field.types';

export type TextareaProps = Omit<
  TextareaHTMLAttributes<HTMLTextAreaElement>,
  'onChange'
> &
  FieldMessageProps & {
    onChange?: (value: string) => void;
    type?: Tone;
  };
