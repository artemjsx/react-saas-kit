import { StorybookContainer, type TCreateMeta, type TStorybookStory } from '@/storybook-helper';

import { Chip } from './Chip';

const META = {
  title: 'UI/Chip',
  component: Chip,
  parameters: {
    layout: 'centered',
  },
} satisfies TCreateMeta<typeof Chip>;

export default META;

type TStory = TStorybookStory<typeof META>;

const SIZES = [4, 8, 12] as const;
const VARIANTS = ['contained', 'outlined'] as const;
const COLORS = ['primary', 'secondary'] as const;

export const Basic: TStory = {
  name: 'Базовый',
  args: {
    children: 'Активный',
  },
};

export const Sizes: TStory = {
  name: 'Размеры',
  render: () => {
    return (
      <StorybookContainer width='auto'>
        {SIZES.map((size) => (
          <Chip
            key={size}
            size={size}
          >
            Размер {size}
          </Chip>
        ))}
      </StorybookContainer>
    );
  },
};

export const Variants: TStory = {
  name: 'Варианты',
  render: () => {
    return (
      <StorybookContainer width={360}>
        {COLORS.map((color) => (
          <div
            key={color}
            style={{
              display: 'flex',
              gap: 12,
              flexWrap: 'wrap',
              alignItems: 'center',
            }}
          >
            {VARIANTS.map((variant) => (
              <Chip
                key={`${color}-${variant}`}
                color={color}
                variant={variant}
              >
                {color} {variant}
              </Chip>
            ))}
          </div>
        ))}
      </StorybookContainer>
    );
  },
};
