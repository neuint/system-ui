import clsx from 'clsx';
import {
  type FC,
  type KeyboardEvent,
  useCallback,
  useEffect,
  useRef,
  useState,
} from 'react';

import { useId } from '../../hooks/useId';
import { useOutsidePress } from '../../hooks/useOutsidePress';
import { Button } from '../Button';
import styles from './Menu.module.scss';
import type { MenuProps } from './Menu.types';

export const Menu: FC<MenuProps> = ({
  label,
  items,
  className,
  type = 'primary',
  variant,
  size,
  disabled,
}) => {
  const id = useId();
  const root = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);

  const close = useCallback(() => setOpen(false), []);
  useOutsidePress(root, open, close);

  const buttons = () =>
    Array.from(
      list.current?.querySelectorAll<HTMLButtonElement>(
        'button:not(:disabled)',
      ) ?? [],
    );

  useEffect(() => {
    if (open) {
      list.current
        ?.querySelector<HTMLButtonElement>('button:not(:disabled)')
        ?.focus();
    }
  }, [open]);

  const closeAndReturn = () => {
    close();
    trigger.current?.focus();
  };

  const handleKeyDown = (event: KeyboardEvent) => {
    if (event.key === 'Tab') return close();
    const all = buttons();
    const at = all.indexOf(document.activeElement as HTMLButtonElement);
    const targets: Record<string, number> = {
      ArrowDown: (at + 1) % all.length,
      ArrowUp: (at - 1 + all.length) % all.length,
      Home: 0,
      End: all.length - 1,
    };
    if (event.key === 'Escape') closeAndReturn();
    else if (event.key in targets) all[targets[event.key]]?.focus();
    else return;
    event.preventDefault();
    event.stopPropagation();
  };

  return (
    <div ref={root} className={clsx(styles.root, className)} data-type={type}>
      <Button
        ref={trigger}
        type={type}
        variant={variant}
        size={size}
        disabled={disabled}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={open ? id : undefined}
        onClick={() => setOpen(!open)}
      >
        {label}
      </Button>
      {open && (
        <div
          ref={list}
          id={id}
          role="menu"
          className={styles.list}
          onKeyDown={handleKeyDown}
        >
          {items.map((item, index) =>
            'separator' in item ? (
              // biome-ignore lint/suspicious/noArrayIndexKey: separators have no identity
              <hr key={index} className={styles.separator} />
            ) : (
              <button
                // biome-ignore lint/suspicious/noArrayIndexKey: items are static
                key={index}
                type="button"
                role="menuitem"
                tabIndex={-1}
                disabled={item.disabled}
                data-type={item.type}
                className={styles.item}
                onClick={() => {
                  closeAndReturn();
                  item.onSelect?.();
                }}
              >
                {item.label}
                {item.shortcut && (
                  <kbd className={styles.shortcut}>{item.shortcut}</kbd>
                )}
              </button>
            ),
          )}
        </div>
      )}
    </div>
  );
};
