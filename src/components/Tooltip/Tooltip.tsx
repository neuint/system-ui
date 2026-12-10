import clsx from 'clsx';
import { cloneElement, type FC } from 'react';

import { useId } from '../../hooks/useId';
import styles from './Tooltip.module.scss';
import type { TooltipProps } from './Tooltip.types';

export const Tooltip: FC<TooltipProps> = ({
  content,
  children,
  className,
  type = 'primary',
}) => {
  const id = useId();
  return (
    <span className={clsx(styles.root, className)} data-type={type}>
      {cloneElement(children, { 'aria-describedby': id })}
      <span role="tooltip" id={id} className={styles.tip}>
        {content}
      </span>
    </span>
  );
};
