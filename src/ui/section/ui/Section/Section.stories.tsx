import { StorybookContainer, type TCreateMeta, type TStorybookStory } from '@/storybook-helper';

import { Typography } from '../../../typography';
import { Section } from './Section';

const META = {
  title: 'UI/Section',
  component: Section,
  parameters: {
    layout: 'centered',
  },
} satisfies TCreateMeta<typeof Section>;

export default META;

type TStory = TStorybookStory<typeof META>;

const SIZES = [4, 8, 12, 16, 20, 24] as const;
const BORDER_RADIUS_VALUES = [0, 4, 8, 12, 16, 20, 24] as const;
const VARIANTS = [
  { label: 'Primary', value: 'primary' },
  { label: 'Secondary', value: 'secondary' },
  { label: 'Success', value: 'success' },
  { label: 'Error', value: 'error' },
] as const;

export const Basic: TStory = {
  name: 'Базовый',
  args: {
    children: 'Содержимое секции',
  },
};

export const Sizes: TStory = {
  name: 'Размеры',
  render: () => {
    return (
      <StorybookContainer width={360}>
        {SIZES.map((size) => (
          <Section
            key={size}
            size={size}
          >
            Размер {size}
          </Section>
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
        {VARIANTS.map((variant) => (
          <Section
            key={variant.value}
            variant={variant.value}
          >
            {variant.label}
          </Section>
        ))}
      </StorybookContainer>
    );
  },
};

export const BorderRadius: TStory = {
  name: 'Скругление',
  render: () => {
    return (
      <StorybookContainer width={360}>
        {BORDER_RADIUS_VALUES.map((borderRadius) => (
          <Section
            key={borderRadius}
            borderRadius={borderRadius}
            size={12}
          >
            Скругление {borderRadius}
          </Section>
        ))}
      </StorybookContainer>
    );
  },
};

export const AsTag: TStory = {
  name: 'Как тег',
  render: () => {
    return (
      <StorybookContainer width={360}>
        <Section as='section'>
          <Typography
            as='h3'
            size={20}
          >
            Section
          </Typography>
          <Typography>Секция может рендериться нужным HTML-тегом.</Typography>
        </Section>
      </StorybookContainer>
    );
  },
};
