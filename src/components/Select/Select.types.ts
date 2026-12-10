import type { Option, Size, Tone } from '../../types/common';
import type { FieldMessageProps } from '../Field/Field.types';

export type SelectProps = FieldMessageProps & {
  options: Option[];
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
  disabled?: boolean;
  /** Adds a hidden input so the value is submitted with a form. */
  name?: string;
  id?: string;
  className?: string;
  type?: Tone;
  size?: Size;
  'aria-label'?: string;
};
