import clsx from 'clsx';
import { type FC, useEffect, useLayoutEffect, useRef } from 'react';

import styles from './Text.module.scss';
import type { TextProps } from './Text.types';

const tags = {
  body: 'p',
  title: 'h2',
  heading: 'h3',
  caption: 'p',
  code: 'code',
} as const;

// About 4ms a character, but never longer than 400ms for the whole block.
const duration = (length: number) => Math.max(120, Math.min(400, length * 4));

const prefersReducedMotion = () =>
  typeof matchMedia === 'function' &&
  matchMedia('(prefers-reduced-motion: reduce)').matches;

// Runs before the first paint in the browser, so the text never flashes up
// before typing starts; useLayoutEffect would warn during server rendering.
const useBeforePaint =
  typeof window === 'undefined' ? useEffect : useLayoutEffect;

/*
  Typing is painted over the text with the CSS Custom Highlight API: the
  characters not typed yet are coloured transparent and the cursor is the
  next character drawn as a solid block. The text itself stays one plain
  text node the whole time, so every line wraps exactly as it will at the
  end. Splitting it into elements, even unstyled ones, changes where lines
  wrap, and words would jump between lines while typing.
*/
const HIDDEN = 'sui-text-hidden';
const CURSOR = 'sui-text-cursor';

const highlight = (name: string) => {
  if (typeof Highlight !== 'function' || typeof CSS === 'undefined') {
    return null;
  }
  // The registry is a map of names to highlights, and a highlight is a set of
  // ranges; their map and set methods are only typed with the DOM.Iterable
  // lib, which this project does not include.
  const registry = CSS.highlights as unknown as
    | Map<string, Set<Range>>
    | undefined;
  if (!registry) return null;
  let found = registry.get(name);
  if (!found) {
    found = new Highlight() as unknown as Set<Range>;
    registry.set(name, found);
  }
  return found;
};

export const Text: FC<TextProps> = ({
  children,
  variant = 'body',
  type = 'primary',
  typing = true,
  as,
  className,
  ...rest
}) => {
  const Tag: React.ElementType = as ?? tags[variant];
  const text =
    typeof children === 'string' || typeof children === 'number'
      ? String(children)
      : null;
  const ref = useRef<HTMLElement>(null);

  useBeforePaint(() => {
    const root = ref.current;
    const node = root?.firstChild;
    if (
      !typing ||
      !text ||
      !root ||
      !node ||
      root.childNodes.length !== 1 ||
      node.nodeType !== Node.TEXT_NODE ||
      prefersReducedMotion()
    ) {
      return;
    }
    const hidden = highlight(HIDDEN);
    const cursor = highlight(CURSOR);
    // Without highlight support the text is simply shown.
    if (!hidden || !cursor) return;

    // Where each character starts, so the cursor never cuts one in half.
    const offsets = [0];
    for (const character of text) {
      offsets.push(offsets[offsets.length - 1] + character.length);
    }
    const total = offsets.length - 1;
    const hiddenRange = root.ownerDocument.createRange();
    const cursorRange = root.ownerDocument.createRange();
    const show = (count: number) => {
      cursorRange.setStart(node, offsets[count]);
      cursorRange.setEnd(node, offsets[count + 1]);
      hiddenRange.setStart(node, offsets[count + 1]);
      hiddenRange.setEnd(node, offsets[total]);
    };
    const finish = () => {
      hidden.delete(hiddenRange);
      cursor.delete(cursorRange);
    };

    show(0);
    hidden.add(hiddenRange);
    cursor.add(cursorRange);

    let frame = 0;
    let observer: IntersectionObserver | undefined;
    const start = () => {
      const from = performance.now();
      const tick = () => {
        const progress = (performance.now() - from) / duration(total);
        const next = Math.ceil(progress * total);
        if (next >= total) return finish();
        show(next);
        frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    };

    if (typeof IntersectionObserver === 'function') {
      observer = new IntersectionObserver((entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer?.disconnect();
        start();
      });
      observer.observe(root);
    } else {
      start();
    }

    return () => {
      observer?.disconnect();
      cancelAnimationFrame(frame);
      finish();
    };
  }, [typing, text]);

  return (
    <Tag
      {...rest}
      ref={ref}
      className={clsx(styles.root, className)}
      data-variant={variant}
      data-type={type}
    >
      {children}
    </Tag>
  );
};
