import { forwardRef } from 'react';

import { useId } from '../../hooks/useId';
import { Field } from '../Field';
import styles from './Input.module.scss';
import type { InputProps } from './Input.types';

export const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      className,
      label,
      hint,
      error,
      prefix,
      type,
      size = 'medium',
      inputType = 'text',
      onChange,
      id: givenId,
      disabled,
      ...rest
    },
    ref,
  ) => {
    const id = useId(givenId);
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
          className={styles.control}
          data-size={size}
          data-disabled={disabled || undefined}
        >
          {prefix && (
            <span className={styles.prefix} aria-hidden="true">
              {prefix}
            </span>
          )}
          <input
            aria-invalid={error ? true : undefined}
            aria-describedby={error || hint ? `${id}-message` : undefined}
            {...rest}
            ref={ref}
            id={id}
            type={inputType}
            disabled={disabled}
            className={styles.input}
            onChange={(event) => onChange?.(event.target.value)}
          />
        </div>
      </Field>
    );
  },
);
Input.displayName = 'Input';
