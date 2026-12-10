import type { AlertProps } from '../Alert/Alert.types';

export type ToastProps = AlertProps & {
  /** Milliseconds before `onClose` is called; 0 keeps the toast open. */
  duration?: number;
};
