import { type RefObject, useEffect } from 'react';

export const useOutsidePress = (
  ref: RefObject<HTMLElement | null>,
  active: boolean,
  onPress: () => void,
) => {
  useEffect(() => {
    if (!active) return;
    const handle = (event: MouseEvent) => {
      if (!ref.current?.contains(event.target as Node)) onPress();
    };
    document.addEventListener('mousedown', handle);
    return () => document.removeEventListener('mousedown', handle);
  }, [ref, active, onPress]);
};
