import type { CSSProperties } from 'react';

import { StorybookContainer, type TCreateMeta, type TStorybookStory } from '@/storybook-helper';

import { GridCol } from '../GridCol';
import { Grid } from './Grid';

const META = {
  title: 'UI/Grid',
  component: Grid,
  parameters: {
    layout: 'centered',
  },
} satisfies TCreateMeta<typeof Grid>;

export default META;

type TStory = TStorybookStory<typeof META>;

const ITEMS = [1, 2, 3, 4, 5, 6] as const;

const CELL_STYLE = {
  minHeight: 48,
  padding: 12,
  color: 'var(--text-inverse)',
  textAlign: 'center',
  backgroundColor: 'var(--surface-primary)',
  borderRadius: 'var(--border-radius-4)',
} satisfies CSSProperties;

export const Basic: TStory = {
  name: 'Базовый',
  render: () => {
    return (
      <StorybookContainer width={480}>
        <Grid
          columns={3}
          gap={8}
        >
          {ITEMS.map((item) => (
            <div
              key={item}
              style={CELL_STYLE}
            >
              {item}
            </div>
          ))}
        </Grid>
      </StorybookContainer>
    );
  },
};

export const Columns: TStory = {
  name: 'Колонки',
  render: () => {
    return (
      <StorybookContainer width={520}>
        <Grid
          columns={12}
          gap={8}
        >
          <GridCol span={12}>
            <div style={CELL_STYLE}>12</div>
          </GridCol>
          <GridCol span={6}>
            <div style={CELL_STYLE}>6</div>
          </GridCol>
          <GridCol span={6}>
            <div style={CELL_STYLE}>6</div>
          </GridCol>
          <GridCol span={4}>
            <div style={CELL_STYLE}>4</div>
          </GridCol>
          <GridCol span={4}>
            <div style={CELL_STYLE}>4</div>
          </GridCol>
          <GridCol span={4}>
            <div style={CELL_STYLE}>4</div>
          </GridCol>
        </Grid>
      </StorybookContainer>
    );
  },
};

export const Start: TStory = {
  name: 'Позиция',
  render: () => {
    return (
      <StorybookContainer width={520}>
        <Grid
          columns={12}
          gap={8}
        >
          <GridCol
            start={2}
            span={4}
          >
            <div style={CELL_STYLE}>2 / 4</div>
          </GridCol>
          <GridCol
            start={7}
            span={5}
          >
            <div style={CELL_STYLE}>7 / 5</div>
          </GridCol>
          <GridCol
            start={4}
            span={6}
          >
            <div style={CELL_STYLE}>4 / 6</div>
          </GridCol>
        </Grid>
      </StorybookContainer>
    );
  },
};

export const Alignment: TStory = {
  name: 'Выравнивание',
  render: () => {
    return (
      <StorybookContainer width={520}>
        <Grid
          columns={3}
          gap={8}
          alignItems='center'
          justifyItems='center'
          style={{ minHeight: 160 }}
        >
          {ITEMS.slice(0, 3).map((item) => (
            <div
              key={item}
              style={{
                ...CELL_STYLE,
                width: 72,
                minHeight: 40 + item * 16,
              }}
            >
              {item}
            </div>
          ))}
        </Grid>
      </StorybookContainer>
    );
  },
};
