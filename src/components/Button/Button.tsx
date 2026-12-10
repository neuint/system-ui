import clsx from 'clsx';
import { forwardRef } from 'react';

import { Spinner } from '../Spinner';
import styles from './Button.module.scss';
import type { ButtonProps } from './Button.types';

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      children,
      className,
      disabled,
      loading,
      type = 'primary',
      variant = 'solid',
      size = 'medium',
      htmlType = 'button',
      ...rest
    },
    ref,
  ) => (
    <button
      {...rest}
      ref={ref}
      type={htmlType}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      data-variant={variant}
      data-type={type}
      data-size={size}
      className={clsx(styles.button, className)}
    >
      {loading && <Spinner decorative />}
      {children}
    </button>
  ),
);
Button.displayName = 'Button';
