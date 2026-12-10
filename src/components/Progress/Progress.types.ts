import type { Tone } from '../../types/common';

export type ProgressProps = {
  /** 0-100. Leave out for an indeterminate bar. */
  value?: number;
  label?: string;
  type?: Tone;
  className?: string;
};
