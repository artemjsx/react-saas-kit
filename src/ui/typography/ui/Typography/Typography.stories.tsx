import { StorybookContainer, type TCreateMeta, type TStorybookStory } from '@/storybook-helper';

import { Typography } from './Typography';

const META = {
  title: 'UI/Typography',
  component: Typography,
  parameters: {
    layout: 'centered',
  },
} satisfies TCreateMeta<typeof Typography>;

export default META;

type TStory = TStorybookStory<typeof META>;

const TAGS = ['h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'p', 'span'] as const;
const SIZES = [12, 14, 16, 18, 20, 24, 32, 48] as const;
const WEIGHTS = [300, 400, 600, 800] as const;
const COLORS = ['primary', 'secondary', 'brand', 'success', 'error'] as const;

export const Basic: TStory = {
  name: 'Базовый',
  args: {
    children: 'Текст',
  },
};

export const Tags: TStory = {
  name: 'Теги',
  render: () => {
    return (
      <StorybookContainer width={420}>
        {TAGS.map((tag) => (
          <Typography
            key={tag}
            as={tag}
          >
            {tag} - пример текста
          </Typography>
        ))}
      </StorybookContainer>
    );
  },
};

export const Sizes: TStory = {
  name: 'Размеры',
  render: () => {
    return (
      <StorybookContainer width={420}>
        {SIZES.map((size) => (
          <Typography
            key={size}
            size={size}
          >
            Размер {size}
          </Typography>
        ))}
      </StorybookContainer>
    );
  },
};

export const Weights: TStory = {
  name: 'Насыщенность',
  render: () => {
    return (
      <StorybookContainer width={420}>
        {WEIGHTS.map((weight) => (
          <Typography
            key={weight}
            weight={weight}
          >
            Насыщенность {weight}
          </Typography>
        ))}
      </StorybookContainer>
    );
  },
};

export const Colors: TStory = {
  name: 'Цвета',
  render: () => {
    return (
      <StorybookContainer width={420}>
        {COLORS.map((color) => (
          <Typography
            key={color}
            color={color}
          >
            Цвет {color}
          </Typography>
        ))}
      </StorybookContainer>
    );
  },
};

export const Align: TStory = {
  name: 'Выравнивание',
  render: () => {
    return (
      <StorybookContainer width={420}>
        <Typography align='left'>Текст слева</Typography>
        <Typography align='center'>Текст по центру</Typography>
        <Typography align='right'>Текст справа</Typography>
      </StorybookContainer>
    );
  },
};
