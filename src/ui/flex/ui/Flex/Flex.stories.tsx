import type { CSSProperties } from 'react';

import { StorybookContainer, type TCreateMeta, type TStorybookStory } from '@/storybook-helper';

import { Flex } from './Flex';

const META = {
  title: 'UI/Flex',
  component: Flex,
  parameters: {
    layout: 'centered',
  },
} satisfies TCreateMeta<typeof Flex>;

export default META;

type TStory = TStorybookStory<typeof META>;

const ITEMS = [1, 2, 3, 4, 5, 6] as const;

const BOX_STYLE = {
  minWidth: 56,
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
      <StorybookContainer width={360}>
        <Flex
          gap={8}
          padding={12}
        >
          {ITEMS.slice(0, 3).map((item) => (
            <span
              key={item}
              style={BOX_STYLE}
            >
              {item}
            </span>
          ))}
        </Flex>
      </StorybookContainer>
    );
  },
};

export const Direction: TStory = {
  name: 'Направление',
  render: () => {
    return (
      <StorybookContainer width={240}>
        <Flex
          flexDirection='column'
          gap={8}
        >
          {ITEMS.slice(0, 3).map((item) => (
            <span
              key={item}
              style={BOX_STYLE}
            >
              Элемент {item}
            </span>
          ))}
        </Flex>
      </StorybookContainer>
    );
  },
};

export const Alignment: TStory = {
  name: 'Выравнивание',
  render: () => {
    return (
      <StorybookContainer width={360}>
        <Flex
          gap={8}
          alignItems='center'
          justifyContent='space-between'
        >
          <span style={{ ...BOX_STYLE, minHeight: 32 }}>1</span>
          <span style={{ ...BOX_STYLE, minHeight: 64 }}>2</span>
          <span style={{ ...BOX_STYLE, minHeight: 96 }}>3</span>
        </Flex>
      </StorybookContainer>
    );
  },
};

export const Wrap: TStory = {
  name: 'Перенос',
  render: () => {
    return (
      <StorybookContainer width={280}>
        <Flex
          gap={8}
          flexWrap='wrap'
        >
          {ITEMS.map((item) => (
            <span
              key={item}
              style={{
                ...BOX_STYLE,
                width: 96,
              }}
            >
              {item}
            </span>
          ))}
        </Flex>
      </StorybookContainer>
    );
  },
};
