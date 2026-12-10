import clsx from 'clsx';
import type { FC } from 'react';

import styles from './Breadcrumbs.module.scss';
import type { BreadcrumbsProps } from './Breadcrumbs.types';

export const Breadcrumbs: FC<BreadcrumbsProps> = ({
  items,
  type = 'primary',
  className,
}) => (
  <nav
    aria-label="Breadcrumb"
    className={clsx(styles.root, className)}
    data-type={type}
  >
    <ol className={styles.list}>
      {items.map((item, index) => {
        const last = index === items.length - 1;
        return (
          // biome-ignore lint/suspicious/noArrayIndexKey: crumbs are positional
          <li key={index} className={styles.item}>
            {last ? (
              <span className={styles.current} aria-current="page">
                {item.label}
              </span>
            ) : (
              <a
                className={styles.link}
                href={item.href ?? '#'}
                onClick={(event) => {
                  if (!item.href) event.preventDefault();
                  item.onClick?.(event);
                }}
              >
                {item.label}
              </a>
            )}
          </li>
        );
      })}
    </ol>
  </nav>
);
