import { composeStories } from '@storybook/react';
import { render } from '@testing-library/react';
import { createElement, type FC } from 'react';
import { describe, expect, it, vi } from 'vitest';

import * as library from '../src';

const modules = import.meta.glob<Record<string, unknown>>(
  '../stories/*.stories.tsx',
  { eager: true },
);

describe.each(Object.keys(library))('%s stories', (name) => {
  const module = modules[`../stories/${name}.stories.tsx`];

  it('exist and render without errors', () => {
    expect(module, `stories/${name}.stories.tsx`).toBeDefined();
    const stories = Object.entries(
      composeStories(module as Parameters<typeof composeStories>[0]),
    ) as [string, FC][];
    expect(stories.length).toBeGreaterThan(1);

    const error = vi.spyOn(console, 'error');
    for (const [, Story] of stories) {
      render(createElement(Story)).unmount();
    }
    expect(error).not.toHaveBeenCalled();
    error.mockRestore();
  });
});
