import { StorybookContainer, type TCreateMeta, type TStorybookStory } from '@/storybook-helper';

import { Pointer } from './Pointer';

const META = {
  title: 'UI/Pointer',
  component: Pointer,
  parameters: {
    layout: 'centered',
  },
} satisfies TCreateMeta<typeof Pointer>;

export default META;

type TStory = TStorybookStory<typeof META>;

const SIZES = [4, 8, 12] as const;

export const Basic: TStory = {
  name: 'Базовый',
  render: () => {
    return (
      <StorybookContainer width='auto'>
        <Pointer />
      </StorybookContainer>
    );
  },
};

export const Sizes: TStory = {
  name: 'Размеры',
  render: () => {
    return (
      <StorybookContainer width='auto'>
        {SIZES.map((size) => (
          <div
            key={size}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
            }}
          >
            <Pointer size={size} />
            <span>Размер {size}</span>
          </div>
        ))}
      </StorybookContainer>
    );
  },
};

export const InContent: TStory = {
  name: 'В контенте',
  render: () => {
    return (
      <StorybookContainer>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Pointer />
          <span>Активный статус</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Pointer size={4} />
          <span>Вторичный статус</span>
        </div>
      </StorybookContainer>
    );
  },
};
