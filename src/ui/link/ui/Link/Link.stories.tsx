import { ArrowRight, ExternalLink, LinkIcon } from 'lucide-react';

import { StorybookContainer, type TCreateMeta, type TStorybookStory } from '@/storybook-helper';

import { Link } from './Link';

const META = {
  title: 'UI/Link',
  component: Link,
  parameters: {
    layout: 'centered',
  },
} satisfies TCreateMeta<typeof Link>;

export default META;

type TStory = TStorybookStory<typeof META>;

const VARIANTS = ['underline', 'plain'] as const;
const COLORS = ['primary', 'secondary'] as const;

export const Basic: TStory = {
  name: 'Базовый',
  args: {
    href: '#',
    children: 'Открыть раздел',
  },
};

export const Variants: TStory = {
  name: 'Варианты',
  args: {
    href: '#',
    children: 'Ссылка',
  },
  render: () => {
    return (
      <StorybookContainer>
        {VARIANTS.map((variant) => (
          <Link
            key={variant}
            href='#'
            variant={variant}
          >
            {variant}
          </Link>
        ))}
      </StorybookContainer>
    );
  },
};

export const Colors: TStory = {
  name: 'Цвета',
  args: {
    href: '#',
    children: 'Ссылка',
  },
  render: () => {
    return (
      <StorybookContainer>
        {COLORS.map((color) => (
          <Link
            key={color}
            href='#'
            color={color}
          >
            {color}
          </Link>
        ))}
      </StorybookContainer>
    );
  },
};

export const WithSlots: TStory = {
  name: 'Со слотами',
  args: {
    href: '#',
    children: 'Ссылка',
  },
  render: () => {
    return (
      <StorybookContainer>
        <Link
          href='#'
          beforeSlot={<LinkIcon size={16} />}
        >
          С иконкой слева
        </Link>
        <Link
          href='#'
          afterSlot={<ArrowRight size={16} />}
          variant='plain'
        >
          С иконкой справа
        </Link>
        <Link
          href='#'
          beforeSlot={<ExternalLink size={16} />}
          afterSlot={<ArrowRight size={16} />}
          color='secondary'
        >
          Два слота
        </Link>
      </StorybookContainer>
    );
  },
};
