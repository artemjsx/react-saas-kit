import { useState } from 'react';

import { StorybookContainer, type TCreateMeta, type TStorybookStory } from '@/storybook-helper';

import { Section } from '../../../section';
import { Typography } from '../../../typography';
import { SegmentedControlContent } from '../SegmentedControlContent';
import { SegmentedControl } from './SegmentedControl';

const META = {
  title: 'UI/SegmentedControl',
  component: SegmentedControl,
  parameters: {
    layout: 'centered',
  },
} satisfies TCreateMeta<typeof SegmentedControl>;

export default META;

type TStory = TStorybookStory<typeof META>;

const OPTIONS = [
  { label: 'День', value: 'day' },
  { label: 'Неделя', value: 'week' },
  { label: 'Месяц', value: 'month' },
] as const;

const OPTIONS_WITH_DISABLED = [
  { label: 'Активно', value: 'active' },
  { label: 'Архив', value: 'archive', disabled: true },
  { label: 'Все', value: 'all' },
] as const;

export const Basic: TStory = {
  name: 'Базовый',
  args: {
    options: OPTIONS,
    'aria-label': 'Период',
  },
};

export const Backgrounds: TStory = {
  name: 'Фон',
  args: {
    options: OPTIONS,
    'aria-label': 'Период',
  },
  render: () => {
    return (
      <StorybookContainer>
        <SegmentedControl
          options={OPTIONS}
          backgroundColor='primary'
          aria-label='Основной фон'
        />
        <SegmentedControl
          options={OPTIONS}
          backgroundColor='secondary'
          aria-label='Вторичный фон'
        />
      </StorybookContainer>
    );
  },
};

export const Disabled: TStory = {
  name: 'Отключенный',
  args: {
    options: OPTIONS_WITH_DISABLED,
    'aria-label': 'Статус',
  },
  render: () => {
    return (
      <StorybookContainer>
        <SegmentedControl
          options={OPTIONS_WITH_DISABLED}
          aria-label='Одна отключенная вкладка'
        />
        <SegmentedControl
          options={OPTIONS}
          disabled
          aria-label='Все отключены'
        />
      </StorybookContainer>
    );
  },
};

export const WithContent: TStory = {
  name: 'С контентом',
  args: {
    options: OPTIONS,
    'aria-label': 'Период',
  },
  render: function Render() {
    const [activeIndex, setActiveIndex] = useState(0);

    return (
      <StorybookContainer width={360}>
        <SegmentedControl
          options={OPTIONS}
          value={activeIndex}
          aria-label='Период'
          onClick={({ index }) => setActiveIndex(index)}
        />

        <Section size={12}>
          <SegmentedControlContent
            index={0}
            activeIndex={activeIndex}
          >
            <Typography>Данные за день</Typography>
          </SegmentedControlContent>
          <SegmentedControlContent
            index={1}
            activeIndex={activeIndex}
          >
            <Typography>Данные за неделю</Typography>
          </SegmentedControlContent>
          <SegmentedControlContent
            index={2}
            activeIndex={activeIndex}
          >
            <Typography>Данные за месяц</Typography>
          </SegmentedControlContent>
        </Section>
      </StorybookContainer>
    );
  },
};
