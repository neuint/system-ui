import clsx from 'clsx';
import type { FC } from 'react';

import { Spinner } from '../Spinner';
import styles from './Progress.module.scss';
import type { ProgressProps } from './Progress.types';

export const Progress: FC<ProgressProps> = ({
  value,
  label,
  type = 'primary',
  className,
}) => {
  const percent =
    value === undefined
      ? undefined
      : Math.round(Math.min(100, Math.max(0, value)));
  return (
    <div className={clsx(styles.root, className)} data-type={type}>
      {label && (
        <div className={styles.label}>
          <span>{label}</span>
          {percent === undefined ? (
            <Spinner decorative />
          ) : (
            <span>{percent}%</span>
          )}
        </div>
      )}
      <div
        role="progressbar"
        aria-label={label ?? 'Progress'}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={percent}
        className={styles.track}
      >
        <div
          className={clsx(styles.bar, percent === undefined && styles.loop)}
          style={percent === undefined ? undefined : { width: `${percent}%` }}
        />
      </div>
    </div>
  );
};
