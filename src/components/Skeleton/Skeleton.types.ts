import type { CSSProperties } from 'react';

import type { Tone } from '../../types/common';

export type SkeletonProps = {
  width?: CSSProperties['width'];
  height?: CSSProperties['height'];
  type?: Tone;
  className?: string;
};
