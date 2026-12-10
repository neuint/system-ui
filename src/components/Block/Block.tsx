import clsx from 'clsx';
import type { FC } from 'react';
import styles from './Block.module.scss';
import type { BlockProps } from './Block.types';

export const Block: FC<BlockProps> = ({ className, children, ...rest }) => {
  return (
    <div className={clsx(styles.root, className)} {...rest}>
      {children}
    </div>
  );
};
