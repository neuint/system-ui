import clsx from 'clsx';
import type { FC } from 'react';

import styles from './Card.module.scss';
import type { CardProps } from './Card.types';

export const Card: FC<CardProps> = ({
  title,
  extra,
  footer,
  children,
  className,
  type = 'primary',
  ...rest
}) => (
  <div {...rest} className={clsx(styles.root, className)} data-type={type}>
    {(title || extra) && (
      <header className={styles.header}>
        {title}
        {extra && <span className={styles.extra}>{extra}</span>}
      </header>
    )}
    <div className={styles.body}>{children}</div>
    {footer && <footer className={styles.footer}>{footer}</footer>}
  </div>
);
