import type { CSSProperties } from 'react';

import { StorybookContainer, type TCreateMeta, type TStorybookStory } from '@/storybook-helper';

import { Table, type TTableColumn, type TTableRow } from '../..';
import { ECurrencyCode, PriceCell, TextCell } from '../../../cell';

type TPaymentRow = TTableRow & {
  name: string;
  description: string;
  status: string;
  owner: string;
  amount: number;
  currencyCode: ECurrencyCode;
};

const DATA: TPaymentRow[] = [
  {
    id: 'payments',
    name: 'Платежи',
    description: 'Основной поток',
    status: 'Активен',
    owner: 'Финансы',
    amount: 12500,
    currencyCode: ECurrencyCode.Rub,
  },
  {
    id: 'documents',
    name: 'Документы',
    description: 'Проверка актов',
    status: 'На проверке',
    owner: 'Бэк-офис',
    amount: 8400,
    currencyCode: ECurrencyCode.Rub,
  },
  {
    id: 'clients',
    name: 'Клиенты',
    description: 'Новые заявки',
    status: 'Активен',
    owner: 'Продажи',
    amount: 15200,
    currencyCode: ECurrencyCode.Rub,
  },
  {
    id: 'returns',
    name: 'Возвраты',
    description: 'Компенсации',
    status: 'Риск',
    owner: 'Поддержка',
    amount: -2400,
    currencyCode: ECurrencyCode.Rub,
  },
  {
    id: 'analytics',
    name: 'Аналитика',
    description: 'Еженедельный отчет',
    status: 'Готово',
    owner: 'BI',
    amount: 6200,
    currencyCode: ECurrencyCode.Rub,
  },
];

const VIRTUAL_DATA = Array.from({ length: 80 }, (_, index): TPaymentRow => {
  const source = DATA[index % DATA.length]!;

  return {
    ...source,
    id: `${source.id}-${index + 1}`,
    name: `${source.name} ${index + 1}`,
    amount: source.amount + index * 120,
  };
});

const TABLE_FRAME_STYLE = {
  width: '100%',
  height: 320,
  border: '1px solid var(--border-base)',
  borderRadius: 'var(--border-radius-4)',
  overflow: 'hidden',
} satisfies CSSProperties;

const getTotalAmount = (data: TPaymentRow[]) => {
  return data.reduce((acc, row) => acc + row.amount, 0);
};

const createColumns = (totalAmount: number): TTableColumn<TPaymentRow>[] => [
  {
    id: 'name',
    accessorKey: 'name',
    header: 'Сценарий',
    footer: 'Итого',
    size: 220,
    meta: {
      footerCell: {
        typographyWeight: 600,
      },
    },
    cell: ({ row }) => (
      <TextCell
        title={row.original.name}
        description={row.original.description}
      />
    ),
  },
  {
    id: 'status',
    accessorKey: 'status',
    header: 'Статус',
    size: 140,
    cell: ({ row }) => <TextCell title={row.original.status} />,
  },
  {
    id: 'owner',
    accessorKey: 'owner',
    header: 'Ответственный',
    size: 180,
    cell: ({ row }) => <TextCell title={row.original.owner} />,
  },
  {
    id: 'amount',
    accessorKey: 'amount',
    header: 'Сумма',
    footer: () => (
      <PriceCell
        price={totalAmount}
        currencyCode={ECurrencyCode.Rub}
        justifyContent='end'
        typographyWeight={600}
      />
    ),
    size: 140,
    meta: {
      headCell: {
        justifyContent: 'end',
      },
    },
    cell: ({ row }) => (
      <PriceCell
        price={row.original.amount}
        currencyCode={row.original.currencyCode}
        justifyContent='end'
      />
    ),
  },
];

const COLUMNS = createColumns(getTotalAmount(DATA));
const VIRTUAL_COLUMNS = createColumns(getTotalAmount(VIRTUAL_DATA));

const META = {
  title: 'UI/Table',
  component: Table,
  parameters: {
    layout: 'centered',
  },
} satisfies TCreateMeta<typeof Table>;

export default META;

type TStory = TStorybookStory<typeof META>;

export const Basic: TStory = {
  name: 'Базовый',
  args: {
    columns: [],
    data: [],
  },
  render: () => {
    return (
      <StorybookContainer width={760}>
        <div style={TABLE_FRAME_STYLE}>
          <Table
            columns={COLUMNS}
            data={DATA}
          />
        </div>
      </StorybookContainer>
    );
  },
};

export const Virtualization: TStory = {
  name: 'Виртуализация',
  args: {
    columns: [],
    data: [],
  },
  render: () => {
    return (
      <StorybookContainer width={760}>
        <div style={TABLE_FRAME_STYLE}>
          <Table
            columns={VIRTUAL_COLUMNS}
            data={VIRTUAL_DATA}
          />
        </div>
      </StorybookContainer>
    );
  },
};

export const WithoutTopBorder: TStory = {
  name: 'Без верхней границы',
  args: {
    columns: [],
    data: [],
  },
  render: () => {
    return (
      <StorybookContainer width={760}>
        <div style={TABLE_FRAME_STYLE}>
          <Table
            columns={COLUMNS}
            data={DATA}
            needBorderTop={false}
          />
        </div>
      </StorybookContainer>
    );
  },
};

export const Empty: TStory = {
  name: 'Пустая',
  args: {
    columns: [],
    data: [],
  },
  render: () => {
    return (
      <StorybookContainer width={760}>
        <div style={TABLE_FRAME_STYLE}>
          <Table
            columns={COLUMNS}
            data={[]}
          />
        </div>
      </StorybookContainer>
    );
  },
};
