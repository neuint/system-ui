import clsx from 'clsx';
import type { FC } from 'react';

import styles from './Divider.module.scss';
import type { DividerProps } from './Divider.types';

export const Divider: FC<DividerProps> = ({
  children,
  type = 'primary',
  className,
}) => {
  const props = {
    className: clsx(styles.root, className),
    'data-type': type,
  };
  // With a label it reads as text; without one it is a plain rule.
  return children ? <div {...props}>{children}</div> : <hr {...props} />;
};
