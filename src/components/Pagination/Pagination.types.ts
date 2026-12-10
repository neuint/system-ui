import type { Tone } from '../../types/common';

export type PaginationProps = {
  page: number;
  total: number;
  onChange: (page: number) => void;
  type?: Tone;
  className?: string;
};
