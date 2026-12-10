import clsx from 'clsx';
import type { FC } from 'react';

import styles from './Accordion.module.scss';
import type { AccordionProps } from './Accordion.types';

export const Accordion: FC<AccordionProps> = ({
  items,
  type = 'primary',
  className,
}) => (
  <div className={clsx(styles.root, className)} data-type={type}>
    {items.map((item) => (
      <details key={item.id} className={styles.item} open={item.defaultOpen}>
        <summary className={styles.summary}>{item.title}</summary>
        <div className={styles.content}>{item.content}</div>
      </details>
    ))}
  </div>
);
