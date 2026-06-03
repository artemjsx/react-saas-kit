import { ArrowRight, Check, Plus } from 'lucide-react';

import { StorybookContainer, type TCreateMeta, type TStorybookStory } from '@/storybook-helper';

import { Button } from './Button';

const META = {
  title: 'UI/Button',
  component: Button,
  parameters: {
    layout: 'centered',
  },
} satisfies TCreateMeta<typeof Button>;

export default META;

type TStory = TStorybookStory<typeof META>;

const VARIANTS = ['contained', 'outlined', 'ghost'] as const;
const COLORS = ['primary', 'secondary'] as const;

export const Basic: TStory = {
  name: 'Базовый',
  args: {
    children: 'Сохранить',
  },
};

export const Sizes: TStory = {
  name: 'Размеры',
  render: () => {
    return (
      <StorybookContainer>
        <Button size={32}>Размер 32</Button>
        <Button size={40}>Размер 40</Button>
        <Button size={48}>Размер 48</Button>
      </StorybookContainer>
    );
  },
};

export const Variants: TStory = {
  name: 'Варианты',
  render: () => {
    return (
      <StorybookContainer width={520}>
        {COLORS.map((color) => (
          <div
            key={color}
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
              gap: 12,
            }}
          >
            {VARIANTS.map((variant) => (
              <Button
                key={`${color}-${variant}`}
                color={color}
                variant={variant}
              >
                {variant}
              </Button>
            ))}
          </div>
        ))}
      </StorybookContainer>
    );
  },
};

export const WithIcons: TStory = {
  name: 'С иконками',
  render: () => {
    return (
      <StorybookContainer>
        <Button iconStart={<Plus size={16} />}>Добавить</Button>
        <Button
          iconEnd={<ArrowRight size={16} />}
          variant='outlined'
        >
          Продолжить
        </Button>
        <Button
          iconStart={<Check size={16} />}
          iconEnd={<ArrowRight size={16} />}
          variant='ghost'
        >
          Проверено
        </Button>
      </StorybookContainer>
    );
  },
};

export const Disabled: TStory = {
  name: 'Отключенный',
  render: () => {
    return (
      <StorybookContainer>
        <Button disabled>Contained</Button>
        <Button
          disabled
          variant='outlined'
        >
          Outlined
        </Button>
        <Button
          disabled
          variant='ghost'
        >
          Ghost
        </Button>
      </StorybookContainer>
    );
  },
};

export const AsLink: TStory = {
  name: 'Как ссылка',
  render: () => {
    return (
      <StorybookContainer>
        <Button
          href='#'
          iconEnd={<ArrowRight size={16} />}
        >
          Открыть
        </Button>
      </StorybookContainer>
    );
  },
};
