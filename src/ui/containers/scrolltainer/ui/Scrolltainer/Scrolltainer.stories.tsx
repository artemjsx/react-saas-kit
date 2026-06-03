import { StorybookContainer, type TCreateMeta, type TStorybookStory } from '@/storybook-helper';

import { Scrolltainer } from './Scrolltainer';

const META = {
  title: 'UI/Containers/Scrolltainer',
  component: Scrolltainer,
  parameters: {
    layout: 'centered',
  },
} satisfies TCreateMeta<typeof Scrolltainer>;

export default META;

type TStory = TStorybookStory<typeof META>;

const ITEMS = Array.from({ length: 16 }, (_, index) => index + 1);
const BOTH_AXES_ITEMS = Array.from({ length: 30 }, (_, index) => index + 1);

const DEMO_ITEM_STYLE = {
  padding: 12,
  border: '1px solid var(--border-base)',
  borderRadius: 'var(--border-radius-4)',
  backgroundColor: 'var(--surface-base)',
} as const;

export const Vertical: TStory = {
  name: 'Вертикальный',
  render: () => {
    return (
      <StorybookContainer width={360}>
        <div style={{ height: 220 }}>
          <Scrolltainer>
            <div style={{ display: 'grid', gap: 8 }}>
              {ITEMS.map((item) => (
                <div
                  key={item}
                  style={DEMO_ITEM_STYLE}
                >
                  Элемент {item}
                </div>
              ))}
            </div>
          </Scrolltainer>
        </div>
      </StorybookContainer>
    );
  },
};

export const Horizontal: TStory = {
  name: 'Горизонтальный',
  render: () => {
    return (
      <StorybookContainer width={360}>
        <Scrolltainer>
          <div style={{ display: 'flex', gap: 8, width: 720 }}>
            {ITEMS.slice(0, 8).map((item) => (
              <div
                key={item}
                style={{
                  ...DEMO_ITEM_STYLE,
                  flex: '0 0 120px',
                }}
              >
                Колонка {item}
              </div>
            ))}
          </div>
        </Scrolltainer>
      </StorybookContainer>
    );
  },
};

export const BothAxes: TStory = {
  name: 'Две оси',
  render: () => {
    return (
      <StorybookContainer width={360}>
        <div style={{ height: 160, width: 320 }}>
          <Scrolltainer>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(5, 160px)',
                gap: 8,
                width: 832,
              }}
            >
              {BOTH_AXES_ITEMS.map((item) => (
                <div
                  key={item}
                  style={DEMO_ITEM_STYLE}
                >
                  Ячейка {item}
                </div>
              ))}
            </div>
          </Scrolltainer>
        </div>
      </StorybookContainer>
    );
  },
};
