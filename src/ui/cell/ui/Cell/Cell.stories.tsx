import { StorybookContainer, type TCreateMeta, type TStorybookStory } from '@/storybook-helper';

import { ECurrencyCode, HeadCell, PriceCell, TextCell } from '../../..';
import { Cell } from './Cell';

const META = {
  title: 'UI/Cell',
  component: Cell,
  parameters: {
    layout: 'centered',
  },
} satisfies TCreateMeta<typeof Cell>;

export default META;

type TStory = TStorybookStory<typeof META>;

const ROW_STYLE = {
  display: 'grid',
  gridTemplateColumns: '180px 180px 140px',
  borderBottom: '1px solid var(--border-base)',
} as const;

export const Basic: TStory = {
  name: 'Базовый',
  args: {
    children: 'Содержимое',
  },
};

export const Types: TStory = {
  name: 'Типы',
  render: () => {
    return (
      <StorybookContainer width={500}>
        <div style={{ border: '1px solid var(--border-base)' }}>
          <div style={ROW_STYLE}>
            <HeadCell title='Название' />
            <HeadCell
              title='Статус'
              sort={{ isSorted: 'asc' }}
            />
            <HeadCell
              title='Сумма'
              justifyContent='end'
              sort={{ isSorted: 'desc' }}
            />
          </div>

          <div style={ROW_STYLE}>
            <TextCell
              title='Демо-сценарий'
              description='Описание строки'
            />
            <TextCell title='Активен' />
            <PriceCell
              price={12500.5}
              currencyCode={ECurrencyCode.Rub}
              justifyContent='end'
            />
          </div>

          <div style={ROW_STYLE}>
            <TextCell
              title='Возврат'
              description='Отрицательное значение'
            />
            <TextCell title='Проверка' />
            <PriceCell
              price={-2400}
              currencyCode={ECurrencyCode.Usd}
              justifyContent='end'
            />
          </div>
        </div>
      </StorybookContainer>
    );
  },
};

export const Sizes: TStory = {
  name: 'Размеры',
  render: () => {
    return (
      <StorybookContainer width={360}>
        <Cell size={24}>Размер 24</Cell>
        <Cell size={32}>Размер 32</Cell>
        <Cell size={40}>Размер 40</Cell>
      </StorybookContainer>
    );
  },
};

export const Align: TStory = {
  name: 'Выравнивание',
  render: () => {
    return (
      <StorybookContainer width={360}>
        <Cell justifyContent='start'>Слева</Cell>
        <Cell justifyContent='center'>По центру</Cell>
        <Cell justifyContent='end'>Справа</Cell>
      </StorybookContainer>
    );
  },
};

export const Price: TStory = {
  name: 'Цена',
  render: () => {
    return (
      <StorybookContainer width={360}>
        <PriceCell
          price={1200}
          currencyCode={ECurrencyCode.Rub}
        />
        <PriceCell
          price={45.75}
          currencyCode={ECurrencyCode.Eur}
        />
        <PriceCell
          price={0}
          currencyCode={ECurrencyCode.Usd}
        />
        <PriceCell
          price={-300}
          currencyCode={ECurrencyCode.Usd}
        />
      </StorybookContainer>
    );
  },
};
