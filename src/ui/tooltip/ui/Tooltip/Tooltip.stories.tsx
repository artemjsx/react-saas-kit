import { StorybookContainer, type TCreateMeta, type TStorybookStory } from '@/storybook-helper';

import { Button } from '../../../button';
import { Typography } from '../../../typography';
import { Tooltip } from './Tooltip';

const META = {
  title: 'UI/Tooltip',
  component: Tooltip,
  parameters: {
    layout: 'centered',
  },
} satisfies TCreateMeta<typeof Tooltip>;

export default META;

type TStory = TStorybookStory<typeof META>;

export const Basic: TStory = {
  name: 'Базовый',
  args: {
    slotTooltip: 'Подсказка появляется при наведении',
    children: 'Наведи курсор',
  },
};

export const WithButton: TStory = {
  name: 'С кнопкой',
  args: {
    slotTooltip: 'Действие станет доступно после заполнения формы',
    children: 'Сохранить',
  },
  render: () => {
    return (
      <StorybookContainer width='auto'>
        <Tooltip slotTooltip='Действие станет доступно после заполнения формы'>
          <Button>Сохранить</Button>
        </Tooltip>
      </StorybookContainer>
    );
  },
};

export const LongText: TStory = {
  name: 'Длинный текст',
  args: {
    slotTooltip: 'Длинная подсказка переносится на несколько строк и остается рядом с курсором.',
    children: 'Наведи курсор',
  },
  render: () => {
    return (
      <StorybookContainer width={360}>
        <Tooltip slotTooltip='Длинная подсказка переносится на несколько строк и остается рядом с курсором.'>
          <Typography>Наведи курсор на текст</Typography>
        </Tooltip>
      </StorybookContainer>
    );
  },
};
