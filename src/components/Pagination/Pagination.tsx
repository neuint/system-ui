import clsx from 'clsx';
import type { FC } from 'react';

import { Button } from '../Button';
import styles from './Pagination.module.scss';
import type { PaginationProps } from './Pagination.types';

// First, last, current and its neighbours; null marks a gap.
const getPages = (page: number, total: number) => {
  const wanted = [1, page - 1, page, page + 1, total];
  const shown = Array.from(new Set(wanted))
    .filter((n) => n >= 1 && n <= total)
    .sort((a, b) => a - b);
  return shown.flatMap((n, index) => {
    const gap = n - (shown[index - 1] ?? 0);
    if (gap === 2) return [n - 1, n];
    return gap > 2 ? [null, n] : [n];
  });
};

export const Pagination: FC<PaginationProps> = ({
  page,
  total,
  onChange,
  type = 'primary',
  className,
}) => (
  <nav
    aria-label="Pagination"
    className={clsx(styles.root, className)}
    data-type={type}
  >
    <Button
      className={styles.page}
      type={type}
      variant="ghost"
      aria-label="Previous page"
      disabled={page <= 1}
      onClick={() => onChange(page - 1)}
    >
      {'<'}
    </Button>
    {getPages(page, total).map((n, index) =>
      n === null ? (
        // biome-ignore lint/suspicious/noArrayIndexKey: gaps have no identity
        <span key={`gap-${index}`}>...</span>
      ) : (
        <Button
          key={n}
          className={styles.page}
          type={type}
          variant={n === page ? 'solid' : 'ghost'}
          aria-current={n === page ? 'page' : undefined}
          onClick={() => n !== page && onChange(n)}
        >
          {n}
        </Button>
      ),
    )}
    <Button
      className={styles.page}
      type={type}
      variant="ghost"
      aria-label="Next page"
      disabled={page >= total}
      onClick={() => onChange(page + 1)}
    >
      {'>'}
    </Button>
  </nav>
);
