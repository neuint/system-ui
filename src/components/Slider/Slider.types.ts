import type { Size, Tone } from '../../types/common';
import type { FieldMessageProps } from '../Field/Field.types';

export type SliderProps = FieldMessageProps & {
  value?: number;
  defaultValue?: number;
  onChange?: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  type?: Tone;
  /** The height of the control: the same as an Input of that size. */
  size?: Size;
  disabled?: boolean;
  className?: string;
  id?: string;
  name?: string;
  'aria-label'?: string;
};
