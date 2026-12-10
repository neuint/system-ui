import clsx from 'clsx';
import type { FC } from 'react';

import { useControllable } from '../../hooks/useControllable';
import { useId } from '../../hooks/useId';
import styles from '../../styles/choice.module.scss';
import type { RadioGroupProps } from './RadioGroup.types';

export const RadioGroup: FC<RadioGroupProps> = ({
  options,
  value,
  defaultValue = '',
  onChange,
  label,
  name: givenName,
  disabled,
  type = 'primary',
  className,
}) => {
  const name = useId(givenName);
  const [selected, setSelected] = useControllable(
    value,
    defaultValue,
    onChange,
  );

  return (
    <fieldset
      className={clsx(styles.group, className)}
      data-type={type}
      disabled={disabled}
    >
      {label && <legend className={styles.legend}>{label}</legend>}
      {options.map((option) => (
        <label
          key={option.value}
          className={styles.root}
          data-type={type}
          data-disabled={disabled || option.disabled || undefined}
        >
          <input
            type="radio"
            name={name}
            value={option.value}
            checked={option.value === selected}
            disabled={option.disabled}
            className={styles.input}
            onChange={() => setSelected(option.value)}
          />
          <span className={styles.diamond} aria-hidden="true" />
          {option.label}
        </label>
      ))}
    </fieldset>
  );
};
