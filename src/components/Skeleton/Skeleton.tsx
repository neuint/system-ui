import clsx from 'clsx';
import type { FC } from 'react';

import styles from './Skeleton.module.scss';
import type { SkeletonProps } from './Skeleton.types';

export const Skeleton: FC<SkeletonProps> = ({
  width = '100%',
  height = 12,
  type = 'primary',
  className,
}) => (
  <div
    className={clsx(styles.root, className)}
    style={{ width, height }}
    data-type={type}
    aria-hidden="true"
  />
);
