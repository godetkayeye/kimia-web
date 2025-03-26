'use client';

import Table, {HeaderCell} from '@core/components/legacy-table';
import {Title, Text} from 'rizzui';
import {toCurrency} from '@core/utils/to-currency';
import AvatarCard from "@core/ui/avatar-card.tsx";
import {unitLabel} from "@shared//order/select-options.ts";

const columns = [
  {
    title: <HeaderCell title="Article"/>,
    dataIndex: 'product',
    key: 'product',
    width: 250,
    render: (_: any, row: any) => (
      <div className="flex items-center">
        <div className="relative aspect-square w-12 overflow-hidden rounded-lg">
          <AvatarCard
            src={row?.thumbnail?.name}
            name={row?.article?.article.name}
            avatarProps={{
              name: row?.article?.article.name,
              size: 'lg',
              className: 'rounded-lg',
            }}
          />
        </div>
        <div className="ms-4">
          <Title as="h6" className="!text-sm font-medium">
            {row?.article?.article?.name}
          </Title>
        </div>
      </div>
    ),
  },
  {
    title: <HeaderCell title="Prix unitaire" align="right"/>,
    dataIndex: 'price',
    key: 'price',
    width: 200,
    render: (_: any, row: any) => (
      <Text className="text-end text-sm">{toCurrency(row?.article?.price, row?.article?.currency?.code)}</Text>
    ),
  },
  {
    title: <HeaderCell title="Quantité" align="center"/>,
    dataIndex: 'quantity',
    key: 'quantity',
    width: 150,
    render: (_: any, row: any) => (
      <Text className="text-center text-sm font-semibold">{row.quantity} {unitLabel[row.article.article.unit].toLowerCase()}</Text>
    ),
  },
  {
    title: <HeaderCell title="Total" align="right"/>,
    dataIndex: 'price',
    key: 'price',
    width: 200,
    render: (_: any, row: any) => (
      <Text className="text-end text-sm">
        {toCurrency(row?.amount, row?.currency?.code)}
      </Text>
    ),
  },
];

export default function OrderViewProducts({items}) {
  return (
    <Table
      data={items}
      // @ts-ignore
      columns={columns}
      className="text-sm"
      variant="minimal"
      rowKey={(record) => record.id}
      scroll={{x: 800}}
    />
  );
}
