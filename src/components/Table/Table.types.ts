import type { ReactNode } from 'react';

import type { Tone } from '../../types/common';

export type TableColumn<Row> = {
  key: string;
  title: ReactNode;
  align?: 'left' | 'right';
  sortable?: boolean;
  render?: (row: Row) => ReactNode;
};

export type TableSort = { key: string; direction: 'asc' | 'desc' };

export type TableProps<Row> = {
  columns: TableColumn<Row>[];
  data: Row[];
  rowKey: (row: Row) => string;
  selectedKey?: string;
  onRowClick?: (row: Row) => void;
  /** The table only shows the sort state; order `data` yourself. */
  sort?: TableSort;
  onSort?: (sort: TableSort) => void;
  type?: Tone;
  className?: string;
};
