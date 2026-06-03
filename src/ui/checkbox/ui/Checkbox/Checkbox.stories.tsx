import { StorybookContainer, type TCreateMeta, type TStorybookStory } from '@/storybook-helper';

import { Checkbox } from './Checkbox';

const META = {
  title: 'UI/Checkbox',
  component: Checkbox,
  parameters: {
    layout: 'centered',
  },
} satisfies TCreateMeta<typeof Checkbox>;

export default META;

type TStory = TStorybookStory<typeof META>;

export const Basic: TStory = {
  name: 'Базовый',
  args: {
    label: 'Получать уведомления',
  },
};

export const Sizes: TStory = {
  name: 'Размеры',
  render: () => {
    return (
      <StorybookContainer>
        <Checkbox
          size={16}
          label='Размер 16'
          defaultChecked
        />
        <Checkbox
          size={20}
          label='Размер 20'
          defaultChecked
        />
        <Checkbox
          size={24}
          label='Размер 24'
          defaultChecked
        />
      </StorybookContainer>
    );
  },
};

export const States: TStory = {
  name: 'Состояния',
  render: () => {
    return (
      <StorybookContainer>
        <Checkbox label='Не выбран' />
        <Checkbox
          label='Выбран'
          defaultChecked
        />
        <Checkbox
          label='Отключен'
          disabled
        />
        <Checkbox
          label='Выбран и отключен'
          defaultChecked
          disabled
        />
      </StorybookContainer>
    );
  },
};

export const WithoutLabel: TStory = {
  name: 'Без текста',
  render: () => {
    return (
      <StorybookContainer width='auto'>
        <Checkbox
          aria-label='Выбрать'
          defaultChecked
        />
      </StorybookContainer>
    );
  },
};
