import type { CheckboxProps } from '../Checkbox/Checkbox.types';

export type SwitchProps = Omit<CheckboxProps, 'indeterminate'>;
