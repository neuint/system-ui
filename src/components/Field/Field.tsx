import clsx from 'clsx';
import type { FC } from 'react';

import styles from './Field.module.scss';
import type { FieldProps } from './Field.types';

// Internal: label, hint and error around a form control.
export const Field: FC<FieldProps> = ({
  id,
  className,
  type = 'primary',
  label,
  hint,
  error,
  children,
}) => (
  <div
    className={clsx(styles.root, className)}
    data-type={error ? 'danger' : type}
  >
    {label && (
      <label className={styles.label} htmlFor={id}>
        {label}
      </label>
    )}
    {children}
    {(error || hint) && (
      <span
        id={`${id}-message`}
        className={clsx(styles.message, error && styles.error)}
      >
        {error ? <>[!] {error}</> : hint}
      </span>
    )}
  </div>
);
