import { useState } from 'react';

let counter = 0;

// React.useId needs React 18; the package supports older versions.
export const useId = (given?: string) => {
  const [generated] = useState(() => `sui-${++counter}`);
  return given ?? generated;
};
