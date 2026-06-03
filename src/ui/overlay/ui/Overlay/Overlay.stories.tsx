import { useState } from 'react';

import { StorybookContainer, type TCreateMeta, type TStorybookStory } from '@/storybook-helper';

import { Overlay } from './Overlay';

const META = {
  title: 'UI/Overlay',
  component: Overlay,
  parameters: {
    layout: 'centered',
  },
} satisfies TCreateMeta<typeof Overlay>;

export default META;

type TStory = TStorybookStory<typeof META>;

const PREVIEW_STYLE = {
  position: 'relative',
  height: 220,
  overflow: 'hidden',
  border: '1px solid var(--border-base)',
  borderRadius: 'var(--border-radius-4)',
  backgroundColor: 'var(--surface-base)',
} as const;

const OVERLAY_STYLE = {
  position: 'absolute',
} as const;

const PANEL_STYLE = {
  width: 220,
  padding: 16,
  color: 'var(--text-base)',
  backgroundColor: 'var(--surface-base)',
  borderRadius: 'var(--border-radius-4)',
} as const;

export const Basic: TStory = {
  name: 'Базовый',
  render: () => {
    return (
      <StorybookContainer width={360}>
        <div style={PREVIEW_STYLE}>
          <Overlay style={OVERLAY_STYLE} />
        </div>
      </StorybookContainer>
    );
  },
};

export const WithContent: TStory = {
  name: 'С контентом',
  render: () => {
    return (
      <StorybookContainer width={360}>
        <div style={PREVIEW_STYLE}>
          <Overlay style={OVERLAY_STYLE}>
            <div style={PANEL_STYLE}>Контент поверх overlay</div>
          </Overlay>
        </div>
      </StorybookContainer>
    );
  },
};

export const CloseByBackdrop: TStory = {
  name: 'Закрытие по фону',
  render: function Render() {
    const [isOpen, setIsOpen] = useState(true);

    return (
      <StorybookContainer width={360}>
        <div style={PREVIEW_STYLE}>
          {!isOpen && (
            <button
              type='button'
              onClick={() => setIsOpen(true)}
            >
              Показать overlay
            </button>
          )}

          {isOpen && (
            <Overlay
              style={OVERLAY_STYLE}
              onClose={() => setIsOpen(false)}
            >
              <div style={PANEL_STYLE}>Клик по фону закроет overlay</div>
            </Overlay>
          )}
        </div>
      </StorybookContainer>
    );
  },
};
