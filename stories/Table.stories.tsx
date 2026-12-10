import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';

import { Badge, Table, type TableSort, type Tone } from '../src';
import { Column, tones } from './helpers';

type Node = { node: string; address: string; findings: number; status: Tone };

const nodes: Node[] = [
  { node: 'node-01', address: '10.0.4.11', findings: 0, status: 'primary' },
  { node: 'node-03', address: '10.0.4.13', findings: 27, status: 'highlight' },
  { node: 'node-07', address: '10.0.4.17', findings: 318, status: 'warning' },
  { node: 'node-09', address: '10.0.4.19', findings: 4, status: 'danger' },
];

const labels: Record<Tone, string> = {
  primary: 'Online',
  highlight: 'Scanning',
  secondary: 'Idle',
  warning: 'Degraded',
  danger: 'Offline',
};

const columns = [
  { key: 'node', title: 'Node', sortable: true },
  { key: 'address', title: 'Address' },
  {
    key: 'status',
    title: 'Status',
    render: (row: Node) => (
      <Badge type={row.status}>{labels[row.status]}</Badge>
    ),
  },
  {
    key: 'findings',
    title: 'Findings',
    align: 'right' as const,
    sortable: true,
  },
];

// The table shows the sort state; the data is ordered here.
const Interactive = () => {
  const [sort, setSort] = useState<TableSort>({
    key: 'node',
    direction: 'asc',
  });
  const [selected, setSelected] = useState('node-07');
  const key = sort.key as 'node' | 'findings';
  const sorted = [...nodes].sort((a, b) => {
    const order = a[key] > b[key] ? 1 : -1;
    return sort.direction === 'asc' ? order : -order;
  });

  return (
    <Table
      columns={columns}
      data={sorted}
      rowKey={(row) => row.node}
      selectedKey={selected}
      onRowClick={(row) => setSelected(row.node)}
      sort={sort}
      onSort={setSort}
    />
  );
};

const meta: Meta = {
  title: 'Components/Table',
  component: Table,
};

export default meta;

export const SortAndSelect: StoryObj = { render: () => <Interactive /> };

export const ReadOnly: StoryObj = {
  render: () => (
    <Table columns={columns} data={nodes} rowKey={(row) => row.node} />
  ),
};

export const Tones: StoryObj = {
  render: () => (
    <Column style={{ alignItems: 'stretch' }}>
      {tones.map((tone) => (
        <Table
          key={tone}
          type={tone}
          columns={[
            { key: 'node', title: tone },
            { key: 'address', title: 'Address' },
          ]}
          data={nodes.slice(0, 2)}
          rowKey={(row) => row.node}
        />
      ))}
    </Column>
  ),
};
