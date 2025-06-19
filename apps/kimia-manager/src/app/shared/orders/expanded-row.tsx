import { Row } from "@tanstack/react-table";
import Image from "next/image";
import { PiXBold } from "react-icons/pi";
import { Flex, Text, Title } from "rizzui";
import { OrderItem } from '@core/types/order';
import { toCurrency } from '@core/utils/to-currency'

export function CustomExpandedComponent<TData extends Record<string, any>>(row: Row<TData>) {
  //const t = useTranslations();
  const items = row?.original?.items;
console.log(row?.original)
  if (items.length === 0) {
    return (
      <Flex
        align="center"
        justify="center"
      >
        <Text className="p-4 text-xl text-gray-500">Pas d'articles dans cette commande.</Text>
      </Flex>
    );
  }

  return (
    <div className="grid grid-cols-1 divide-y bg-gray-0 px-[26px] py-4 dark:bg-gray-50">
      {row.original.items.map((item: OrderItem) => (
        <article
          key={item.id + item.article.name}
          className="flex items-center justify-between py-6 first-of-type:pt-2.5 last-of-type:pb-2.5"
        >
          <div className="flex items-start">
            <div className="relative me-4 aspect-[80/60] w-20 flex-shrink-0 overflow-hidden rounded-md bg-gray-100">
              <Image
                fill
                className="object-cover"
                src={item.article.article?.image?.contentUrl || ""}
                alt={item.article?.name || ""}
              />
            </div>
            <header>
              <Title
                as="h4"
                className="mb-0.5 text-sm font-medium"
              >
                {item.article.name}
              </Title>
              <Text className="text-xs text-gray-500">{toCurrency(item.article.salePrice, item.article.currency?.code)}</Text>
            </header>
          </div>
          <div className="flex w-full max-w-xs items-center justify-between gap-4">
            <div className="flex items-center">
              <PiXBold
                size={13}
                className="me-1 text-gray-500"
              />{" "}
              <Text
                as="span"
                className="font-medium text-gray-900 dark:text-gray-700"
              >
                {item.quantity}
              </Text>
            </div>
            <Text className="font-medium text-gray-900 dark:text-gray-700">
              {toCurrency(item.amount, item.currency?.code)}
            </Text>
          </div>
        </article>
      ))}
    </div>
  );
}
