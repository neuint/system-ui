import clsx from 'clsx';
import type { FC } from 'react';

import styles from './Alert.module.scss';
import type { AlertProps } from './Alert.types';

const icons = {
  primary: '[+]',
  highlight: '[i]',
  secondary: '[-]',
  warning: '[!]',
  danger: '[x]',
};

export const Alert: FC<AlertProps> = ({
  title,
  children,
  className,
  type = 'primary',
  onClose,
  ...rest
}) => (
  <div
    role={type === 'warning' || type === 'danger' ? 'alert' : 'status'}
    {...rest}
    className={clsx(styles.root, className)}
    data-type={type}
  >
    <span aria-hidden="true">{icons[type]}</span>
    <div className={styles.content}>
      {title && <span className={styles.title}>{title}</span>}
      {children && <span className={styles.message}>{children}</span>}
    </div>
    {onClose && (
      <button
        type="button"
        className={styles.close}
        aria-label="Close"
        onClick={onClose}
      >
        [x]
      </button>
    )}
  </div>
);
