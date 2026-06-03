import { StorybookContainer, type TCreateMeta, type TStorybookStory } from '@/storybook-helper';

import { Pagination } from './Pagination';

const META = {
  title: 'UI/Pagination',
  component: Pagination,
  parameters: {
    layout: 'centered',
  },
} satisfies TCreateMeta<typeof Pagination>;

export default META;

type TStory = TStorybookStory<typeof META>;

export const Basic: TStory = {
  name: 'Базовый',
  args: {
    count: 20,
    totalCount: 120,
  },
};

export const Counters: TStory = {
  name: 'Счетчики',
  args: {
    count: 20,
    totalCount: 120,
  },
  render: () => {
    return (
      <StorybookContainer width={520}>
        <Pagination
          count={10}
          totalCount={100}
        />
        <Pagination
          count={50}
          totalCount={100}
        />
        <Pagination
          count={100}
          totalCount={100}
        />
      </StorybookContainer>
    );
  },
};

export const Narrow: TStory = {
  name: 'Узкий контейнер',
  args: {
    count: 20,
    totalCount: 120,
  },
  render: (props) => {
    return (
      <StorybookContainer width={280}>
        <Pagination {...props} />
      </StorybookContainer>
    );
  },
};
