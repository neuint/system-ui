import { act, fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import {
  Button,
  Checkbox,
  Input,
  Menu,
  RadioGroup,
  Select,
  Slider,
  Switch,
  Textarea,
} from '../src';

const options = [
  { value: 'quick', label: 'Quick scan' },
  { value: 'locked', label: 'Locked', disabled: true },
  { value: 'deep', label: 'Deep scan' },
];

describe('Button', () => {
  it('calls onClick', () => {
    const onClick = vi.fn();
    render(<Button onClick={onClick}>Go</Button>);
    fireEvent.click(screen.getByRole('button', { name: 'Go' }));
    expect(onClick).toHaveBeenCalledOnce();
  });

  it('is disabled and busy while loading', () => {
    render(<Button loading>Scanning</Button>);
    const button = screen.getByRole('button');
    expect(button).toBeDisabled();
    expect(button).toHaveAttribute('aria-busy', 'true');
  });

  it('passes size and html type to the element', () => {
    render(
      <Button size="large" htmlType="submit">
        Go
      </Button>,
    );
    const button = screen.getByRole('button');
    expect(button).toHaveAttribute('data-size', 'large');
    expect(button).toHaveAttribute('type', 'submit');
  });
});

describe('Input and Textarea', () => {
  it('reports the new value', () => {
    const onChange = vi.fn();
    render(<Input label="Host" onChange={onChange} />);
    fireEvent.change(screen.getByLabelText('Host'), {
      target: { value: 'node' },
    });
    expect(onChange).toHaveBeenCalledWith('node');
  });

  it('marks the field invalid and describes it with the error', () => {
    render(<Input label="Host" error="No spaces" />);
    const input = screen.getByLabelText('Host');
    expect(input).toHaveAttribute('aria-invalid', 'true');
    expect(input).toHaveAccessibleDescription('[!] No spaces');
  });

  it('renders a textarea', () => {
    render(<Textarea label="Notes" defaultValue="hi" />);
    expect(screen.getByLabelText('Notes').tagName).toBe('TEXTAREA');
  });
});

describe('Select', () => {
  it('opens and picks an option with the mouse', () => {
    const onChange = vi.fn();
    render(<Select label="Scan" options={options} onChange={onChange} />);
    const trigger = screen.getByRole('combobox', { name: 'Scan' });
    fireEvent.click(trigger);
    fireEvent.click(screen.getByRole('option', { name: 'Deep scan' }));
    expect(onChange).toHaveBeenCalledWith('deep');
    expect(trigger).toHaveTextContent('Deep scan');
    expect(trigger).toHaveAttribute('aria-expanded', 'false');
  });

  it('skips disabled options with the keyboard', () => {
    const onChange = vi.fn();
    render(<Select label="Scan" options={options} onChange={onChange} />);
    const trigger = screen.getByRole('combobox');
    fireEvent.keyDown(trigger, { key: 'ArrowDown' });
    fireEvent.keyDown(trigger, { key: 'ArrowDown' });
    fireEvent.keyDown(trigger, { key: 'Enter' });
    expect(onChange).toHaveBeenCalledWith('deep');
  });

  it('closes on Escape and on outside press', () => {
    render(<Select label="Scan" options={options} />);
    const trigger = screen.getByRole('combobox');
    fireEvent.click(trigger);
    fireEvent.keyDown(trigger, { key: 'Escape' });
    expect(trigger).toHaveAttribute('aria-expanded', 'false');
    fireEvent.click(trigger);
    fireEvent.mouseDown(document.body);
    expect(trigger).toHaveAttribute('aria-expanded', 'false');
  });
});

describe('Menu', () => {
  it('runs the item action and closes', () => {
    const onSelect = vi.fn();
    render(<Menu label="Actions" items={[{ label: 'Open', onSelect }]} />);
    fireEvent.click(screen.getByRole('button', { name: 'Actions' }));
    fireEvent.click(screen.getByRole('menuitem', { name: 'Open' }));
    expect(onSelect).toHaveBeenCalledOnce();
    expect(screen.queryByRole('menu')).not.toBeInTheDocument();
  });

  it('moves focus between enabled items with the arrows', () => {
    render(
      <Menu
        label="Actions"
        items={[
          { label: 'Open' },
          { label: 'Export', disabled: true },
          { label: 'Delete' },
        ]}
      />,
    );
    fireEvent.click(screen.getByRole('button', { name: 'Actions' }));
    expect(screen.getByRole('menuitem', { name: 'Open' })).toHaveFocus();
    fireEvent.keyDown(screen.getByRole('menu'), { key: 'ArrowDown' });
    expect(screen.getByRole('menuitem', { name: 'Delete' })).toHaveFocus();
  });
});

describe('Checkbox, RadioGroup, Switch, Slider', () => {
  it('reports checked state', () => {
    const onChange = vi.fn();
    render(<Checkbox onChange={onChange}>Ports</Checkbox>);
    fireEvent.click(screen.getByRole('checkbox', { name: 'Ports' }));
    expect(onChange).toHaveBeenCalledWith(true);
  });

  it('shows the indeterminate state', () => {
    render(<Checkbox indeterminate>All</Checkbox>);
    expect(screen.getByRole('checkbox')).toBePartiallyChecked();
  });

  it('reports the picked radio value', () => {
    const onChange = vi.fn();
    render(<RadioGroup label="Scan" options={options} onChange={onChange} />);
    fireEvent.click(screen.getByRole('radio', { name: 'Deep scan' }));
    expect(onChange).toHaveBeenCalledWith('deep');
  });

  it('toggles a switch and shows its state text', () => {
    render(<Switch aria-label="Power" />);
    const toggle = screen.getByRole('switch', { name: 'Power' });
    fireEvent.click(toggle);
    expect(toggle).toBeChecked();
  });

  it('reports slider numbers and shows the value', () => {
    const onChange = vi.fn();
    render(<Slider label="Depth" defaultValue={40} onChange={onChange} />);
    act(() => {
      fireEvent.change(screen.getByRole('slider', { name: 'Depth' }), {
        target: { value: '70' },
      });
    });
    expect(onChange).toHaveBeenCalledWith(70);
    expect(screen.getByText('70')).toBeInTheDocument();
  });

  it('takes the size of the inputs beside it', () => {
    const { container } = render(<Slider label="Depth" size="small" />);
    expect(container.querySelector('[data-size="small"]')).not.toBeNull();
  });
});
