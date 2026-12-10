import clsx from 'clsx';
import { type FC, type KeyboardEvent, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';

import { useId } from '../../hooks/useId';
import styles from './Modal.module.scss';
import type { ModalProps } from './Modal.types';

const FOCUSABLE =
  'a[href], button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"])';

export const Modal: FC<ModalProps> = ({
  open,
  onClose,
  title,
  footer,
  children,
  className,
  type = 'primary',
}) => {
  const id = useId();
  const dialog = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement as HTMLElement | null;
    const { overflow } = document.body.style;
    document.body.style.overflow = 'hidden';
    dialog.current?.focus();
    return () => {
      document.body.style.overflow = overflow;
      previous?.focus();
    };
  }, [open]);

  if (!open) return null;

  const handleKeyDown = (event: KeyboardEvent) => {
    if (event.key === 'Escape') onClose();
    if (event.key !== 'Tab') return;
    const items = Array.from(
      dialog.current?.querySelectorAll<HTMLElement>(FOCUSABLE) ?? [],
    );
    const edge = event.shiftKey ? items[0] : items[items.length - 1];
    const wrap = event.shiftKey ? items[items.length - 1] : items[0];
    const at = document.activeElement;
    if (at === edge || at === dialog.current || !items.length) {
      event.preventDefault();
      (wrap ?? dialog.current)?.focus();
    }
  };

  return createPortal(
    // biome-ignore lint/a11y/noStaticElementInteractions: backdrop press is a mouse shortcut; Escape covers keys
    <div
      role="presentation"
      className={styles.backdrop}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        ref={dialog}
        role="dialog"
        aria-modal="true"
        aria-labelledby={title ? `${id}-title` : undefined}
        tabIndex={-1}
        className={clsx(styles.dialog, className)}
        data-type={type}
        onKeyDown={handleKeyDown}
      >
        <header className={styles.header}>
          <span id={`${id}-title`}>{title}</span>
          <button
            type="button"
            className={styles.close}
            aria-label="Close"
            onClick={onClose}
          >
            [x]
          </button>
        </header>
        <div className={styles.body}>{children}</div>
        {footer && <footer className={styles.footer}>{footer}</footer>}
      </div>
    </div>,
    document.body,
  );
};
