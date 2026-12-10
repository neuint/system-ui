import clsx from 'clsx';
import type { FC, KeyboardEvent } from 'react';

import { useControllable } from '../../hooks/useControllable';
import { useId } from '../../hooks/useId';
import styles from './Tabs.module.scss';
import type { TabsProps } from './Tabs.types';

export const Tabs: FC<TabsProps> = ({
  items,
  value,
  defaultValue,
  onChange,
  type = 'primary',
  className,
  'aria-label': ariaLabel,
}) => {
  const id = useId();
  const enabled = items.filter((item) => !item.disabled);
  const [selected, setSelected] = useControllable(
    value,
    defaultValue ?? enabled[0]?.id ?? '',
    onChange,
  );
  const active = items.find((item) => item.id === selected);

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const at = enabled.findIndex((item) => item.id === selected);
    const targets: Record<string, number> = {
      ArrowRight: (at + 1) % enabled.length,
      ArrowLeft: (at - 1 + enabled.length) % enabled.length,
      Home: 0,
      End: enabled.length - 1,
    };
    const next = enabled[targets[event.key]];
    if (!next) return;
    event.preventDefault();
    setSelected(next.id);
    document.getElementById(`${id}-tab-${next.id}`)?.focus();
  };

  return (
    <div className={clsx(styles.root, className)} data-type={type}>
      <div
        role="tablist"
        aria-label={ariaLabel}
        className={styles.list}
        onKeyDown={handleKeyDown}
      >
        {items.map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            id={`${id}-tab-${item.id}`}
            aria-selected={item.id === selected}
            aria-controls={`${id}-panel`}
            tabIndex={item.id === selected ? 0 : -1}
            disabled={item.disabled}
            className={styles.tab}
            onClick={() => setSelected(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>
      <div
        role="tabpanel"
        id={`${id}-panel`}
        aria-labelledby={`${id}-tab-${selected}`}
        className={styles.panel}
      >
        {active?.content}
      </div>
    </div>
  );
};
