import {
  type FC,
  type KeyboardEvent,
  useCallback,
  useRef,
  useState,
} from 'react';

import { useControllable } from '../../hooks/useControllable';
import { useId } from '../../hooks/useId';
import { useOutsidePress } from '../../hooks/useOutsidePress';
import { Field } from '../Field';
import styles from './Select.module.scss';
import type { SelectProps } from './Select.types';

export const Select: FC<SelectProps> = ({
  options,
  value,
  defaultValue = '',
  onChange,
  placeholder = 'Select...',
  disabled,
  name,
  id: givenId,
  className,
  type,
  size = 'medium',
  label,
  hint,
  error,
  'aria-label': ariaLabel,
}) => {
  const id = useId(givenId);
  const root = useRef<HTMLDivElement>(null);
  const [selected, setSelected] = useControllable(
    value,
    defaultValue,
    onChange,
  );
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);

  const close = useCallback(() => setOpen(false), []);
  useOutsidePress(root, open, close);

  const enabled = options
    .map((option, index) => (option.disabled ? -1 : index))
    .filter((index) => index >= 0);
  const current = options.find((option) => option.value === selected);

  const show = () => {
    const index = options.findIndex((option) => option.value === selected);
    setActive(index >= 0 ? index : (enabled[0] ?? -1));
    setOpen(true);
  };

  const pick = (index: number) => {
    const option = options[index];
    if (!option || option.disabled) return;
    setSelected(option.value);
    close();
  };

  const move = (step: number) => {
    const at = enabled.indexOf(active);
    const next = Math.min(enabled.length - 1, Math.max(0, at + step));
    setActive(enabled[next] ?? -1);
  };

  const handleKeyDown = (event: KeyboardEvent) => {
    if (!open) {
      if (['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(event.key)) {
        event.preventDefault();
        show();
      }
      return;
    }
    if (event.key === 'Tab') return close();
    const actions: Record<string, () => void> = {
      ArrowDown: () => move(1),
      ArrowUp: () => move(-1),
      Home: () => setActive(enabled[0] ?? -1),
      End: () => setActive(enabled[enabled.length - 1] ?? -1),
      Enter: () => pick(active),
      ' ': () => pick(active),
      Escape: close,
    };
    const action = actions[event.key];
    if (!action) return;
    event.preventDefault();
    // Keep Escape from also closing a surrounding Modal.
    event.stopPropagation();
    action();
  };

  return (
    <Field
      id={id}
      className={className}
      type={type}
      label={label}
      hint={hint}
      error={error}
    >
      <div ref={root} className={styles.root}>
        <button
          type="button"
          role="combobox"
          id={id}
          aria-label={ariaLabel}
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-controls={open ? `${id}-list` : undefined}
          aria-activedescendant={
            open && active >= 0 ? `${id}-option-${active}` : undefined
          }
          aria-describedby={error || hint ? `${id}-message` : undefined}
          disabled={disabled}
          className={styles.control}
          data-size={size}
          data-open={open || undefined}
          data-disabled={disabled || undefined}
          onClick={() => (open ? close() : show())}
          onKeyDown={handleKeyDown}
        >
          <span className={current ? styles.value : styles.placeholder}>
            {current?.label ?? placeholder}
          </span>
          <svg
            className={styles.chevron}
            width="10"
            height="6"
            viewBox="0 0 10 6"
            aria-hidden="true"
          >
            <path d="M0 0h2l3 3 3-3h2L5 6z" fill="currentColor" />
          </svg>
        </button>
        {open && (
          <div role="listbox" id={`${id}-list`} className={styles.list}>
            {options.map((option, index) => (
              // biome-ignore lint/a11y/useKeyWithClickEvents: keys are handled on the combobox
              <div
                key={option.value}
                id={`${id}-option-${index}`}
                role="option"
                tabIndex={-1}
                aria-selected={option.value === selected}
                aria-disabled={option.disabled || undefined}
                data-active={index === active || undefined}
                className={styles.option}
                onMouseDown={(event) => event.preventDefault()}
                onMouseEnter={() => !option.disabled && setActive(index)}
                onClick={() => pick(index)}
              >
                {option.label}
              </div>
            ))}
          </div>
        )}
        {name && <input type="hidden" name={name} value={selected} />}
      </div>
    </Field>
  );
};
