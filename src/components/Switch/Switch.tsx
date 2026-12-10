import clsx from 'clsx';
import type { FC } from 'react';

import styles from '../../styles/choice.module.scss';
import type { SwitchProps } from './Switch.types';

export const Switch: FC<SwitchProps> = ({
  children,
  className,
  type = 'primary',
  onChange,
  disabled,
  ...rest
}) => (
  <label
    className={clsx(styles.root, className)}
    data-type={type}
    data-disabled={disabled || undefined}
  >
    <input
      {...rest}
      type="checkbox"
      // biome-ignore lint/a11y/useAriaPropsForRole: a native checkbox carries its checked state
      role="switch"
      disabled={disabled}
      className={styles.input}
      onChange={(event) => onChange?.(event.target.checked)}
    />
    <span className={styles.track} aria-hidden="true" />
    {children ?? <span className={styles.state} aria-hidden="true" />}
  </label>
);
