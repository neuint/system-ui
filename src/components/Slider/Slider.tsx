import type { CSSProperties, FC } from 'react';

import { useControllable } from '../../hooks/useControllable';
import { useId } from '../../hooks/useId';
import { Field } from '../Field';
import styles from './Slider.module.scss';
import type { SliderProps } from './Slider.types';

export const Slider: FC<SliderProps> = ({
  value,
  defaultValue,
  onChange,
  min = 0,
  max = 100,
  step = 1,
  label,
  hint,
  error,
  type,
  size = 'medium',
  disabled,
  className,
  id: givenId,
  name,
  'aria-label': ariaLabel,
}) => {
  const id = useId(givenId);
  const [current, setCurrent] = useControllable(
    value,
    defaultValue ?? min,
    onChange,
  );
  const ratio =
    max > min ? Math.min(1, Math.max(0, (current - min) / (max - min))) : 0;

  return (
    <Field
      id={id}
      className={className}
      type={type}
      label={label}
      hint={hint}
      error={error}
    >
      <div
        className={styles.root}
        data-size={size}
        data-disabled={disabled || undefined}
        style={
          {
            '--sui-ratio': ratio,
            '--sui-digits': Math.max(String(min).length, String(max).length),
          } as CSSProperties
        }
      >
        <div className={styles.track}>
          <input
            type="range"
            id={id}
            name={name}
            aria-label={ariaLabel}
            min={min}
            max={max}
            step={step}
            value={current}
            disabled={disabled}
            className={styles.input}
            onChange={(event) => setCurrent(Number(event.target.value))}
          />
          <span className={styles.line} />
          <span className={styles.fill} />
          <span className={styles.marks} />
          <span className={styles.thumb} />
        </div>
        <span className={styles.value} aria-hidden="true">
          {current}
        </span>
      </div>
    </Field>
  );
};
