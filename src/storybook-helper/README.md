# storybook-helper

Локальные вспомогательные утилиты для Storybook проекта.

## Что внутри

`TCreateMeta` - тип для статического `META` в story-файле.

`TStorybookStory` - тип для story на основе `META`.

`StorybookContainer` - общий контейнер для демонстрации компонентов в stories.

## Пример

```tsx
import { StorybookContainer, type TCreateMeta, type TStorybookStory } from '@/storybook-helper';

import { Button } from './Button';

const META = {
  title: 'UI/Button',
  component: Button,
} satisfies TCreateMeta<typeof Button>;

export default META;

type TStory = TStorybookStory<typeof META>;

export const Basic: TStory = {
  name: 'Базовый',
  render: (props) => {
    return (
      <StorybookContainer>
        <Button {...props} />
      </StorybookContainer>
    );
  },
};
```

`META` должен оставаться статическим объектом. Storybook индексирует CSF-файлы до выполнения кода и не принимает `default export`, созданный через вызов функции.
