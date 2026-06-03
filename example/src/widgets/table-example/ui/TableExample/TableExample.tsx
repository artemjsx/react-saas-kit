import { ECurrencyCode, PriceCell, Table, TextCell, type TTableColumn, type TTableRow } from 'react-saas-kit';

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
    id: 'subscriptions',
    name: 'Подписки',
    description: 'Ежемесячные списания',
    status: 'Активно',
    owner: 'Финансы',
    amount: 12500,
    currencyCode: ECurrencyCode.Rub,
  },
  {
    id: 'documents',
    name: 'Документы',
    description: 'Акты и счета',
    status: 'На проверке',
    owner: 'Бэк-офис',
    amount: 8400,
    currencyCode: ECurrencyCode.Rub,
  },
  {
    id: 'support',
    name: 'Поддержка',
    description: 'Заявки клиентов',
    status: 'В работе',
    owner: 'Сервис',
    amount: 5200,
    currencyCode: ECurrencyCode.Rub,
  },
  {
    id: 'returns',
    name: 'Возвраты',
    description: 'Компенсации',
    status: 'Риск',
    owner: 'Операции',
    amount: -2400,
    currencyCode: ECurrencyCode.Rub,
  },
];

const getTotalAmount = (data: TPaymentRow[]) => {
  return data.reduce((acc, row) => acc + row.amount, 0);
};

const TOTAL_AMOUNT = getTotalAmount(DATA);

const COLUMNS: TTableColumn<TPaymentRow>[] = [
  {
    id: 'name',
    accessorKey: 'name',
    header: 'Сценарий',
    footer: 'Итого',
    size: 240,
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
    size: 160,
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
        price={TOTAL_AMOUNT}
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

export const TableExample = () => {
  return (
    <Table
      columns={COLUMNS}
      data={DATA}
    />
  );
};
