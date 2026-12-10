import { act, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import {
  Accordion,
  Alert,
  Breadcrumbs,
  Modal,
  Pagination,
  Progress,
  Table,
  Tabs,
  Text,
  Toast,
  Tooltip,
} from '../src';

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

describe('Tabs', () => {
  const items = [
    { id: 'a', label: 'Overview', content: 'first' },
    { id: 'b', label: 'Archive', content: 'second', disabled: true },
    { id: 'c', label: 'Logs', content: 'third' },
  ];

  it('switches panel on click', () => {
    render(<Tabs items={items} />);
    fireEvent.click(screen.getByRole('tab', { name: 'Logs' }));
    expect(screen.getByRole('tabpanel')).toHaveTextContent('third');
  });

  it('skips disabled tabs with the arrows', () => {
    render(<Tabs items={items} />);
    fireEvent.keyDown(screen.getByRole('tab', { name: 'Overview' }), {
      key: 'ArrowRight',
    });
    expect(screen.getByRole('tab', { name: 'Logs' })).toHaveAttribute(
      'aria-selected',
      'true',
    );
  });
});

describe('Alert and Toast', () => {
  it('closes on the close button', () => {
    const onClose = vi.fn();
    render(<Alert title="Saved" onClose={onClose} />);
    fireEvent.click(screen.getByRole('button', { name: 'Close' }));
    expect(onClose).toHaveBeenCalledOnce();
  });

  it('closes itself after its duration, even if the parent re-renders', () => {
    vi.useFakeTimers();
    const onClose = vi.fn();
    const { rerender } = render(
      <Toast title="Saved" duration={1000} onClose={() => onClose()} />,
    );
    act(() => vi.advanceTimersByTime(600));
    rerender(<Toast title="Saved" duration={1000} onClose={() => onClose()} />);
    act(() => vi.advanceTimersByTime(400));
    expect(onClose).toHaveBeenCalledOnce();
  });
});

describe('Modal', () => {
  it('renders nothing while closed', () => {
    render(<Modal open={false} onClose={() => {}} title="Delete" />);
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('is a named dialog that closes on Escape and backdrop only', () => {
    const onClose = vi.fn();
    render(
      <Modal open onClose={onClose} title="Delete">
        body
      </Modal>,
    );
    const dialog = screen.getByRole('dialog', { name: 'Delete' });
    fireEvent.mouseDown(screen.getByText('body'));
    expect(onClose).not.toHaveBeenCalled();
    fireEvent.keyDown(dialog, { key: 'Escape' });
    fireEvent.mouseDown(dialog.parentElement as HTMLElement);
    expect(onClose).toHaveBeenCalledTimes(2);
  });

  it('takes focus and gives it back', () => {
    const { rerender } = render(<button type="button">outside</button>);
    screen.getByText('outside').focus();
    const view = (open: boolean) => (
      <>
        <button type="button">outside</button>
        <Modal open={open} onClose={() => {}} title="Delete" />
      </>
    );
    rerender(view(true));
    expect(screen.getByRole('dialog')).toHaveFocus();
    rerender(view(false));
    expect(screen.getByText('outside')).toHaveFocus();
  });
});

describe('Tooltip and Progress', () => {
  it('describes its child', () => {
    render(
      <Tooltip content="Runs on all nodes">
        <button type="button">Scan</button>
      </Tooltip>,
    );
    expect(screen.getByRole('button')).toHaveAccessibleDescription(
      'Runs on all nodes',
    );
  });

  it('clamps the value and drops it when indeterminate', () => {
    const { rerender } = render(<Progress label="Scan" value={140} />);
    const bar = screen.getByRole('progressbar', { name: 'Scan' });
    expect(bar).toHaveAttribute('aria-valuenow', '100');
    rerender(<Progress label="Scan" />);
    expect(bar).not.toHaveAttribute('aria-valuenow');
  });
});

describe('Table', () => {
  const columns = [{ key: 'node', title: 'Node', sortable: true }];
  const data = [{ node: 'node-01' }, { node: 'node-07' }];

  it('selects a row by click or Enter and asks for sorting', () => {
    const onRowClick = vi.fn();
    const onSort = vi.fn();
    render(
      <Table
        columns={columns}
        data={data}
        rowKey={(row) => row.node}
        onRowClick={onRowClick}
        onSort={onSort}
        sort={{ key: 'node', direction: 'asc' }}
      />,
    );
    fireEvent.click(screen.getByText('node-01'));
    fireEvent.keyDown(screen.getByText('node-07').closest('tr') as Element, {
      key: 'Enter',
    });
    expect(onRowClick.mock.calls).toEqual([[data[0]], [data[1]]]);
    fireEvent.click(screen.getByRole('button', { name: /Node/ }));
    expect(onSort).toHaveBeenCalledWith({ key: 'node', direction: 'desc' });
  });
});

describe('Accordion, Breadcrumbs, Pagination', () => {
  it('opens the items marked open', () => {
    render(
      <Accordion
        items={[{ id: 'a', title: 'Network', content: 'x', defaultOpen: true }]}
      />,
    );
    expect(screen.getByRole('group')).toHaveAttribute('open');
  });

  it('marks the last crumb as the current page', () => {
    render(
      <Breadcrumbs
        items={[{ label: 'root', href: '/' }, { label: 'scan-042' }]}
      />,
    );
    expect(screen.getByText('scan-042')).toHaveAttribute(
      'aria-current',
      'page',
    );
  });

  it('shows first, last and neighbours, and reports the page', () => {
    const onChange = vi.fn();
    render(<Pagination page={6} total={12} onChange={onChange} />);
    const pages = screen
      .getAllByRole('button')
      .map((button) => button.textContent);
    expect(pages).toEqual(['<', '1', '5', '6', '7', '12', '>']);
    fireEvent.click(screen.getByRole('button', { name: 'Next page' }));
    expect(onChange).toHaveBeenCalledWith(7);
  });
});

describe('Text', () => {
  const long = 'x'.repeat(500);
  const fakeTime = () =>
    vi.useFakeTimers({
      toFake: ['requestAnimationFrame', 'cancelAnimationFrame', 'performance'],
    });

  // jsdom cannot paint highlights, so stand in for the CSS Custom Highlight
  // API and read the typing progress from the ranges the component sets.
  let registry: Map<string, Set<Range>>;
  beforeEach(() => {
    registry = new Map();
    vi.stubGlobal('Highlight', class extends Set<Range> {});
    vi.stubGlobal('CSS', { highlights: registry });
  });
  const ranges = (name: string) => [...(registry.get(name) ?? [])];
  // Characters typed so far: where the cursor sits, or null when done.
  const typed = () => ranges('sui-text-cursor')[0]?.startOffset ?? null;
  // The text must stay one plain text node: splitting it into elements
  // changes where lines wrap, so words would jump while typing.
  const plainText = (root: HTMLElement) => {
    const nodes = (root.firstChild as HTMLElement).childNodes;
    return nodes.length === 1 && nodes[0].nodeType === Node.TEXT_NODE
      ? nodes[0].textContent
      : null;
  };

  it('types the text in within 400ms without splitting it', () => {
    fakeTime();
    const { container } = render(<Text>{long}</Text>);
    act(() => vi.advanceTimersByTime(200));
    const half = typed() ?? 0;
    expect(half).toBeGreaterThan(0);
    expect(half).toBeLessThan(500);
    expect(plainText(container)).toBe(long);
    const [cursor] = ranges('sui-text-cursor');
    expect(cursor.endOffset).toBe(half + 1);
    const [hidden] = ranges('sui-text-hidden');
    expect([hidden.startOffset, hidden.endOffset]).toEqual([half + 1, 500]);
    act(() => vi.advanceTimersByTime(250));
    expect(typed()).toBeNull();
    expect(ranges('sui-text-hidden')).toEqual([]);
    expect(plainText(container)).toBe(long);
  });

  it('keeps the cursor on whole characters', () => {
    fakeTime();
    const text = '\u{1F6F0}\u{1F6F0}\u{1F6F0}\u{1F6F0}';
    render(<Text>{text}</Text>);
    act(() => vi.advanceTimersByTime(60));
    const [cursor] = ranges('sui-text-cursor');
    expect(cursor.startOffset % 2).toBe(0);
    expect(cursor.endOffset - cursor.startOffset).toBe(2);
  });

  it('removes its ranges when it goes away mid-typing', () => {
    fakeTime();
    const { unmount } = render(<Text>{long}</Text>);
    act(() => vi.advanceTimersByTime(100));
    expect(typed()).not.toBeNull();
    unmount();
    expect(ranges('sui-text-cursor')).toEqual([]);
    expect(ranges('sui-text-hidden')).toEqual([]);
  });

  it('shows the text at once when typing is off', () => {
    const { container } = render(<Text typing={false}>hello</Text>);
    expect(plainText(container)).toBe('hello');
    expect(typed()).toBeNull();
  });

  it('shows the text at once for reduced motion', () => {
    vi.stubGlobal('matchMedia', () => ({ matches: true }));
    render(<Text>hello</Text>);
    expect(typed()).toBeNull();
  });

  it('shows the text at once where highlights are not supported', () => {
    vi.stubGlobal('CSS', {});
    fakeTime();
    const { container } = render(<Text>hello</Text>);
    act(() => vi.advanceTimersByTime(60));
    expect(plainText(container)).toBe('hello');
  });

  it('waits until it is on screen', () => {
    let show = () => {};
    vi.stubGlobal(
      'IntersectionObserver',
      class {
        constructor(
          callback: (entries: { isIntersecting: boolean }[]) => void,
        ) {
          show = () => callback([{ isIntersecting: true }]);
        }
        observe() {}
        disconnect() {}
      },
    );
    fakeTime();
    render(<Text>hello</Text>);
    act(() => vi.advanceTimersByTime(1000));
    expect(typed()).toBe(0);
    act(() => show());
    act(() => vi.advanceTimersByTime(200));
    expect(typed()).toBeNull();
  });
});
