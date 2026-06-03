import { StorybookContainer, type TCreateMeta, type TStorybookStory } from '@/storybook-helper';

import { Hr } from './Hr';

const META = {
  title: 'UI/Hr',
  component: Hr,
  parameters: {
    layout: 'centered',
  },
} satisfies TCreateMeta<typeof Hr>;

export default META;

type TStory = TStorybookStory<typeof META>;

export const Basic: TStory = {
  name: 'Базовый',
  render: (props) => {
    return (
      <StorybookContainer>
        <Hr {...props} />
      </StorybookContainer>
    );
  },
};

export const InContent: TStory = {
  name: 'В контенте',
  render: (props) => {
    return (
      <StorybookContainer>
        <span>Основной контент</span>
        <Hr {...props} />
        <span>Дополнительный контент</span>
      </StorybookContainer>
    );
  },
};
