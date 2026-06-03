import { Search } from 'lucide-react';

import { StorybookContainer, type TCreateMeta, type TStorybookStory } from '@/storybook-helper';

import { Input } from './Input';

const META = {
  title: 'UI/Input',
  component: Input,
  parameters: {
    layout: 'centered',
  },
} satisfies TCreateMeta<typeof Input>;

export default META;

type TStory = TStorybookStory<typeof META>;

export const Basic: TStory = {
  name: 'Базовый',
  args: {
    label: 'Название',
    placeholder: 'Введите название',
  },
};

export const Sizes: TStory = {
  name: 'Размеры',
  render: () => {
    return (
      <StorybookContainer>
        <Input
          size={32}
          label='Размер 32'
          placeholder='Введите значение'
        />
        <Input
          size={40}
          label='Размер 40'
          placeholder='Введите значение'
        />
        <Input
          size={48}
          label='Размер 48'
          placeholder='Введите значение'
        />
      </StorybookContainer>
    );
  },
};

export const Types: TStory = {
  name: 'Типы',
  render: () => {
    return (
      <StorybookContainer>
        <Input
          type='text'
          label='Текст'
          placeholder='Иван'
        />
        <Input
          type='email'
          label='Почта'
          placeholder='mail@example.com'
        />
        <Input
          type='password'
          label='Пароль'
          placeholder='Введите пароль'
        />
        <Input
          type='number'
          label='Количество'
          placeholder='10'
        />
      </StorybookContainer>
    );
  },
};

export const WithIcon: TStory = {
  name: 'С иконкой',
  render: () => {
    return (
      <StorybookContainer>
        <Input
          label='Поиск'
          placeholder='Найти'
          iconStart={<Search size={16} />}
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
        <Input
          label='Заполнено'
          value='Готовое значение'
          placeholder='Введите значение'
        />
        <Input
          label='Обязательное'
          required
          placeholder='Введите значение'
        />
        <Input
          label='Отключено'
          value='Недоступно'
          disabled
          placeholder='Введите значение'
        />
      </StorybookContainer>
    );
  },
};
