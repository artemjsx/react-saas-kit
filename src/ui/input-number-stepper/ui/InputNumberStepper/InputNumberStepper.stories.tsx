import { StorybookContainer, type TCreateMeta, type TStorybookStory } from '@/storybook-helper';

import { InputNumberStepper } from './InputNumberStepper';

const META = {
  title: 'UI/InputNumberStepper',
  component: InputNumberStepper,
  parameters: {
    layout: 'centered',
  },
} satisfies TCreateMeta<typeof InputNumberStepper>;

export default META;

type TStory = TStorybookStory<typeof META>;

export const Basic: TStory = {
  name: 'Базовый',
  args: {
    defaultValue: 1,
  },
};

export const Step: TStory = {
  name: 'Шаг',
  render: () => {
    return (
      <StorybookContainer width='auto'>
        <InputNumberStepper
          defaultValue={10}
          step={5}
        />
      </StorybookContainer>
    );
  },
};

export const Limits: TStory = {
  name: 'Ограничения',
  render: () => {
    return (
      <StorybookContainer width='auto'>
        <InputNumberStepper
          defaultValue={3}
          min={1}
          max={5}
        />
        <InputNumberStepper
          defaultValue={1}
          min={1}
          max={5}
        />
        <InputNumberStepper
          defaultValue={5}
          min={1}
          max={5}
        />
      </StorybookContainer>
    );
  },
};

export const Disabled: TStory = {
  name: 'Отключен',
  render: () => {
    return (
      <StorybookContainer width='auto'>
        <InputNumberStepper
          defaultValue={2}
          disabled
        />
      </StorybookContainer>
    );
  },
};
