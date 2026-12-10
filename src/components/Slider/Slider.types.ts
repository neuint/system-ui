import type { Tone } from '../../types/common';
import type { FieldMessageProps } from '../Field/Field.types';

export type SliderProps = FieldMessageProps & {
  value?: number;
  defaultValue?: number;
  onChange?: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  type?: Tone;
  disabled?: boolean;
  className?: string;
  id?: string;
  name?: string;
  'aria-label'?: string;
};
