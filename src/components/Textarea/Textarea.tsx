import { forwardRef } from 'react';

import { useId } from '../../hooks/useId';
import { Field } from '../Field';
import styles from './Textarea.module.scss';
import type { TextareaProps } from './Textarea.types';

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  (
    {
      className,
      label,
      hint,
      error,
      type,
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
        <div className={styles.control} data-disabled={disabled || undefined}>
          <textarea
            aria-invalid={error ? true : undefined}
            aria-describedby={error || hint ? `${id}-message` : undefined}
            {...rest}
            ref={ref}
            id={id}
            disabled={disabled}
            className={styles.textarea}
            onChange={(event) => onChange?.(event.target.value)}
          />
        </div>
      </Field>
    );
  },
);
Textarea.displayName = 'Textarea';
