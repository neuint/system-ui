import clsx from 'clsx';
import type { FC } from 'react';

import styles from './Badge.module.scss';
import type { BadgeProps } from './Badge.types';

export const Badge: FC<BadgeProps> = ({
  children,
  className,
  type = 'primary',
  variant = 'bordered',
  dot,
  live,
  ...rest
}) => (
  <span
    {...rest}
    className={clsx(styles.root, className)}
    data-type={type}
    data-variant={variant}
  >
    {(dot || live) && (
      <span
        className={clsx(styles.dot, live && styles.live)}
        aria-hidden="true"
      />
    )}
    {children}
  </span>
);
