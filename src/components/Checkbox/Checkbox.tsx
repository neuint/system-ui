import clsx from 'clsx';
import { type FC, useEffect, useRef } from 'react';

import styles from '../../styles/choice.module.scss';
import type { CheckboxProps } from './Checkbox.types';

export const Checkbox: FC<CheckboxProps> = ({
  children,
  className,
  type = 'primary',
  indeterminate = false,
  onChange,
  disabled,
  ...rest
}) => {
  const input = useRef<HTMLInputElement>(null);

  // No dependencies: a click clears the native flag, so restore it every render.
  useEffect(() => {
    if (input.current) input.current.indeterminate = indeterminate;
  });

  return (
    <label
      className={clsx(styles.root, className)}
      data-type={type}
      data-disabled={disabled || undefined}
    >
      <input
        {...rest}
        ref={input}
        type="checkbox"
        disabled={disabled}
        className={styles.input}
        onChange={(event) => onChange?.(event.target.checked)}
      />
      <span className={styles.box} aria-hidden="true" />
      {children}
    </label>
  );
};
