import clsx from 'clsx';
import { type CSSProperties, type FC, useEffect, useRef } from 'react';

import { Alert } from '../Alert';
import styles from './Toast.module.scss';
import type { ToastProps } from './Toast.types';

export const Toast: FC<ToastProps> = ({
  duration = 4000,
  onClose,
  className,
  style,
  children,
  ...rest
}) => {
  const close = useRef(onClose);
  close.current = onClose;

  useEffect(() => {
    if (!duration) return;
    const timer = setTimeout(() => close.current?.(), duration);
    return () => clearTimeout(timer);
  }, [duration]);

  return (
    <div
      className={clsx(styles.root, className)}
      style={{ '--sui-life': `${duration}ms`, ...style } as CSSProperties}
    >
      <Alert {...rest} onClose={onClose}>
        {children}
      </Alert>
      {duration > 0 && (
        <span className={styles.life} data-type={rest.type ?? 'primary'} />
      )}
    </div>
  );
};
