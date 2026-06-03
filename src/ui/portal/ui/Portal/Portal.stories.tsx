import { useState, type CSSProperties } from 'react';

import { StorybookContainer, type TCreateMeta, type TStorybookStory } from '@/storybook-helper';

import { Portal } from './Portal';

const META = {
  title: 'UI/Portal',
  component: Portal,
  parameters: {
    layout: 'centered',
  },
} satisfies TCreateMeta<typeof Portal>;

export default META;

type TStory = TStorybookStory<typeof META>;

const TARGET_STYLE = {
  display: 'grid',
  minHeight: 160,
  padding: 16,
  placeItems: 'center',
  color: 'var(--text-secondary)',
  border: '1px dashed var(--border-secondary)',
  borderRadius: 'var(--border-radius-4)',
} satisfies CSSProperties;

const CONTENT_STYLE = {
  padding: 12,
  color: 'var(--text-inverse)',
  backgroundColor: 'var(--surface-primary)',
  borderRadius: 'var(--border-radius-4)',
} satisfies CSSProperties;

export const Basic: TStory = {
  name: 'В контейнер',
  render: function Render() {
    const [target, setTarget] = useState<HTMLDivElement | null>(null);

    return (
      <StorybookContainer width={360}>
        <div
          ref={setTarget}
          style={TARGET_STYLE}
        >
          Target
        </div>

        {target && (
          <Portal target={target}>
            <div style={CONTENT_STYLE}>Контент из Portal</div>
          </Portal>
        )}
      </StorybookContainer>
    );
  },
};

export const BodyTarget: TStory = {
  name: 'В body',
  render: () => {
    return (
      <StorybookContainer width={360}>
        <div style={TARGET_STYLE}>Контент ниже рендерится в document.body</div>

        <Portal>
          <div
            style={{
              ...CONTENT_STYLE,
              position: 'fixed',
              right: 16,
              bottom: 16,
              zIndex: 'var(--z-index-overlay)',
            }}
          >
            Portal в body
          </div>
        </Portal>
      </StorybookContainer>
    );
  },
};

export const MultipleTargets: TStory = {
  name: 'Несколько контейнеров',
  render: function Render() {
    const [firstTarget, setFirstTarget] = useState<HTMLDivElement | null>(null);
    const [secondTarget, setSecondTarget] = useState<HTMLDivElement | null>(null);

    return (
      <StorybookContainer width={360}>
        <div
          ref={setFirstTarget}
          style={TARGET_STYLE}
        >
          Первый target
        </div>
        <div
          ref={setSecondTarget}
          style={TARGET_STYLE}
        >
          Второй target
        </div>

        {firstTarget && (
          <Portal target={firstTarget}>
            <div style={CONTENT_STYLE}>Первый Portal</div>
          </Portal>
        )}
        {secondTarget && (
          <Portal target={secondTarget}>
            <div style={CONTENT_STYLE}>Второй Portal</div>
          </Portal>
        )}
      </StorybookContainer>
    );
  },
};
