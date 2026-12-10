import clsx from 'clsx';
import type { FC } from 'react';
import styles from './ButtonGroup.module.css';
import type { ButtonGroupProps } from './ButtonGroup.types';

export const ButtonGroup: FC<ButtonGroupProps> = ({ className, children }) => {
  return <div className={clsx(styles.root, className)}>{children}</div>;
};
