import { StorybookContainer, type TCreateMeta, type TStorybookStory } from '@/storybook-helper';

import { Loader } from './Loader';

const META = {
  title: 'UI/Loader',
  component: Loader,
  parameters: {
    layout: 'centered',
  },
} satisfies TCreateMeta<typeof Loader>;

export default META;

type TStory = TStorybookStory<typeof META>;

export const Basic: TStory = {
  name: 'Базовый',
  render: () => {
    return (
      <StorybookContainer width='auto'>
        <Loader />
      </StorybookContainer>
    );
  },
};

export const Absolute: TStory = {
  name: 'Абсолютный',
  render: () => {
    return (
      <StorybookContainer width={280}>
        <div
          style={{
            position: 'relative',
            height: 160,
            border: '1px solid var(--border-base)',
            borderRadius: 'var(--border-radius-4)',
            backgroundColor: 'var(--surface-base)',
          }}
        >
          <Loader isAbsolutePosition />
        </div>
      </StorybookContainer>
    );
  },
};
