import { useState } from 'react';

export const useControllable = <T>(
  value: T | undefined,
  defaultValue: T,
  onChange?: (next: T) => void,
) => {
  const [own, setOwn] = useState(defaultValue);
  const current = value === undefined ? own : value;
  const set = (next: T) => {
    setOwn(next);
    if (next !== current) onChange?.(next);
  };
  return [current, set] as const;
};
