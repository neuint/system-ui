# @neuint/system-ui

React components in a classic terminal style: monospace type, bracket frames,
and thin lines that draw in on hover. Made for dark pages.

**[Storybook: every component, with live examples and props](https://neuint.github.io/system-ui)**

## Install

```bash
npm install @neuint/system-ui
```

React and React DOM 16.14 or newer are peer dependencies.

## Usage

```tsx
import { useState } from 'react';
import { Button, Card, Input, Modal, Text } from '@neuint/system-ui';

export const Access = () => {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState('');

  return (
    <Card
      title="Access"
      footer={<Button onClick={() => setOpen(true)}>Connect</Button>}
    >
      <Text>Enter a call sign to open the channel.</Text>
      <Input label="Call sign" value={name} onChange={setName} />
      <Modal open={open} onClose={() => setOpen(false)} title="Channel open">
        Welcome, {name || 'stranger'}.
      </Modal>
    </Card>
  );
};
```

There is no stylesheet to import: each component brings its own CSS. Your
bundler needs to handle CSS imports from packages, which Vite, webpack,
Rsbuild and similar tools do out of the box. Only the components you import
end up in your bundle.

The colours are made for a dark background, such as `#080b09`.

## Tones and sizes

Most components take a `type` prop for the colour tone:
`primary` (default), `highlight`, `secondary`, `warning` or `danger`.

```tsx
<Button type="danger">Delete</Button>
<Badge type="highlight">online</Badge>
```

`Button`, `Input` and `Select` also take `size`: `small`, `medium` (default)
or `large`.

Because `type` means the tone, the native types have their own props:
`htmlType` on `Button` and `inputType` on `Input`.

```tsx
<Button htmlType="submit">Send</Button>
<Input inputType="password" label="Key" />
```

## Components

| Group | Components |
| --- | --- |
| Actions | [Button](https://neuint.github.io/system-ui/?path=/docs/components-button--docs), [ButtonGroup](https://neuint.github.io/system-ui/?path=/docs/components-buttongroup--docs), [Menu](https://neuint.github.io/system-ui/?path=/docs/components-menu--docs) |
| Forms | [Input](https://neuint.github.io/system-ui/?path=/docs/components-input--docs), [Textarea](https://neuint.github.io/system-ui/?path=/docs/components-textarea--docs), [Select](https://neuint.github.io/system-ui/?path=/docs/components-select--docs), [Checkbox](https://neuint.github.io/system-ui/?path=/docs/components-checkbox--docs), [RadioGroup](https://neuint.github.io/system-ui/?path=/docs/components-radiogroup--docs), [Switch](https://neuint.github.io/system-ui/?path=/docs/components-switch--docs), [Slider](https://neuint.github.io/system-ui/?path=/docs/components-slider--docs) |
| Feedback | [Alert](https://neuint.github.io/system-ui/?path=/docs/components-alert--docs), [Toast](https://neuint.github.io/system-ui/?path=/docs/components-toast--docs), [Modal](https://neuint.github.io/system-ui/?path=/docs/components-modal--docs), [Tooltip](https://neuint.github.io/system-ui/?path=/docs/components-tooltip--docs), [Progress](https://neuint.github.io/system-ui/?path=/docs/components-progress--docs), [Spinner](https://neuint.github.io/system-ui/?path=/docs/components-spinner--docs), [Skeleton](https://neuint.github.io/system-ui/?path=/docs/components-skeleton--docs) |
| Data and layout | [Table](https://neuint.github.io/system-ui/?path=/docs/components-table--docs), [Card](https://neuint.github.io/system-ui/?path=/docs/components-card--docs), [Accordion](https://neuint.github.io/system-ui/?path=/docs/components-accordion--docs), [Badge](https://neuint.github.io/system-ui/?path=/docs/components-badge--docs), [Divider](https://neuint.github.io/system-ui/?path=/docs/components-divider--docs), [Block](https://neuint.github.io/system-ui/?path=/docs/components-block--docs), [Text](https://neuint.github.io/system-ui/?path=/docs/components-text--docs) |
| Navigation | [Tabs](https://neuint.github.io/system-ui/?path=/docs/components-tabs--docs), [Breadcrumbs](https://neuint.github.io/system-ui/?path=/docs/components-breadcrumbs--docs), [Pagination](https://neuint.github.io/system-ui/?path=/docs/components-pagination--docs), [Link](https://neuint.github.io/system-ui/?path=/docs/components-link--docs) |

Every component and its props are typed; the types ship with the package.

## Text typing

`Text` types plain string content in when it first scrolls into view, in at
most 400ms. The text takes its full space from the start, so nothing around
it moves. Turn it off with `typing={false}`:

```tsx
<Text variant="title">Signal acquired</Text>
<Text typing={false}>Shown at once.</Text>
```

Typing is skipped for people who ask their system for reduced motion, and in
browsers without the CSS Custom Highlight API (before Chrome 105, Safari 17.2
or Firefox 140), where the text is simply shown.

## Customising

Two CSS variables can be set on any ancestor, such as `:root`:

```css
:root {
  --sui-font: 'JetBrains Mono', monospace; /* default: Courier New */
  --sui-surface: #0d1210; /* background of lists, modals, tooltips and toasts */
}
```

Every component also accepts `className`.

## Requirements

- React and React DOM 16.14 or newer.
- An ES module setup. The package does not ship a CommonJS build.

## Development

```bash
npm install
npm run storybook        # Storybook at http://localhost:6006
npm test                 # tests
npm run build            # library into dist/
npm run build:storybook  # Storybook into docs/, served by GitHub Pages
```

## License

[MIT](./LICENSE)
