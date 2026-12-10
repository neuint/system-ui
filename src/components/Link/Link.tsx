import clsx from 'clsx';
import type { AnchorHTMLAttributes, FC } from 'react';

import styles from './Link.module.scss';
import type { LinkProps } from './Link.types';

export const Link: FC<LinkProps> = ({
  className,
  type = 'primary',
  children,
  ...rest
}) => (
  <a
    {...(rest as AnchorHTMLAttributes<HTMLAnchorElement>)}
    className={clsx(styles.root, className)}
    data-type={type}
  >
    {children}
  </a>
);
