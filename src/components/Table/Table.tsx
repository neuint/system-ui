import clsx from 'clsx';
import type { KeyboardEvent, ReactNode } from 'react';

import styles from './Table.module.scss';
import type { TableColumn, TableProps } from './Table.types';

export const Table = <Row,>({
  columns,
  data,
  rowKey,
  selectedKey,
  onRowClick,
  sort,
  onSort,
  type = 'primary',
  className,
}: TableProps<Row>) => {
  const toggle = (key: string) =>
    onSort?.({
      key,
      direction: sort?.key === key && sort.direction === 'asc' ? 'desc' : 'asc',
    });

  const handleKeyDown = (event: KeyboardEvent, row: Row) => {
    if (event.target !== event.currentTarget) return;
    if (event.key !== 'Enter' && event.key !== ' ') return;
    event.preventDefault();
    onRowClick?.(row);
  };

  const cell = (column: TableColumn<Row>, row: Row): ReactNode =>
    column.render
      ? column.render(row)
      : ((row as Record<string, ReactNode>)[column.key] ?? null);

  return (
    <div className={clsx(styles.root, className)} data-type={type}>
      <table className={styles.table}>
        <thead>
          <tr>
            {columns.map((column) => {
              const sorted =
                sort?.key === column.key ? sort.direction : undefined;
              return (
                <th
                  key={column.key}
                  data-align={column.align}
                  aria-sort={
                    sorted && (sorted === 'asc' ? 'ascending' : 'descending')
                  }
                >
                  {column.sortable ? (
                    <button
                      type="button"
                      className={styles.sort}
                      onClick={() => toggle(column.key)}
                    >
                      {column.title}
                      {sorted && (
                        <span aria-hidden="true">
                          {sorted === 'asc' ? ' ^' : ' v'}
                        </span>
                      )}
                    </button>
                  ) : (
                    column.title
                  )}
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody>
          {data.map((row) => {
            const key = rowKey(row);
            return (
              <tr
                key={key}
                tabIndex={onRowClick ? 0 : undefined}
                aria-selected={
                  selectedKey === undefined ? undefined : key === selectedKey
                }
                data-clickable={onRowClick ? true : undefined}
                onClick={onRowClick && (() => onRowClick(row))}
                onKeyDown={onRowClick && ((event) => handleKeyDown(event, row))}
              >
                {columns.map((column) => (
                  <td key={column.key} data-align={column.align}>
                    {cell(column, row)}
                  </td>
                ))}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};
