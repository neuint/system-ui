import clsx from 'clsx';
import type { FC } from 'react';

import styles from './Spinner.module.scss';
import type { SpinnerProps } from './Spinner.types';

// Takes the surrounding text colour.
export const Spinner: FC<SpinnerProps> = ({
  className,
  label = 'Loading',
  decorative,
}) => {
  const bars = (
    <>
      <i />
      <i />
      <i />
    </>
  );
  const classes = clsx(styles.root, className);
  return decorative ? (
    <span className={classes} aria-hidden="true">
      {bars}
    </span>
  ) : (
    // biome-ignore lint/a11y/useSemanticElements: <output> is for form results
    <span className={classes} role="status" aria-label={label}>
      {bars}
    </span>
  );
};
