'use client';

import { Title, Text, Button } from 'rizzui';
import { PiMinus, PiPlus } from 'react-icons/pi';
import Image from 'next/image';
import { useAmountResolver } from "@/hooks/use-amount-resolver";
import {ArticleDepartment} from "@core/types/article-department";
import {useTranslations} from "next-intl";
import { useCart } from '@/store/quick-cart/cart.context'
import cn from "@core/utils/class-names";

interface ProductProps {
  article: ArticleDepartment;
  className?: string;
}

export default function ArticleClassicCard({
  article,
  className,
}: ProductProps) {
  const t = useTranslations("");
  const { name, price, currency } = article;

  const { addItemToCart, isInCart } = useCart();
  const { convertAmountCurrency } = useAmountResolver()

  const image = article.article.image

  return (
    <div className={cn('pb-0.5', className!)}>
      <div className="relative">
        <div className="relative mx-auto aspect-square w-full overflow-hidden rounded-lg bg-gray-100">
          {
            image?.name ? (
              <Image
                alt={`${article.name} thumbnail`}
                src={image.name}
                priority
                quality={90}
                sizes="(max-width: 768px) 100vw"
                className="h-full w-full object-cover"
                width={image.size ?? 500}
                height={image.size ?? 500}
              />
            ) : null
          }
        </div>
        {/* {discount ? (
          <Text
            as="span"
            className="absolute start-5 top-5 rounded-lg bg-white px-2.5 py-1.5 text-xs font-semibold dark:bg-gray-200 dark:text-gray-700"
          >
            {discount}% {t("pos.discount")}
          </Text>
        ) : null} */}
      </div>

      <div className="pt-3">
        <Title as="h6" className="mb-1 truncate font-inter font-semibold">
          {name}
        </Title>

        <Text as="p" className="truncate">
          {/* {description} */}
        </Text>
        <div className="mt-2 flex items-center font-semibold text-gray-900">
          {convertAmountCurrency(Number(price), currency.code)}
        </div>
        <div className="mt-3">
          {isInCart(article.id) ? (
            <QuantityControl item={article} />
          ) : (
            <Button
              onClick={() => addItemToCart(article, 1)}
              className="w-full"
              variant="outline"
            >
              {t("pos.order.select")}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}

function QuantityControl({ item }: { item: ArticleDepartment }) {
  const { addItemToCart, removeItemFromCart, getItemFromCart } = useCart();
  return (
    <div className="flex h-10 w-full items-center justify-between rounded-md border border-gray-300 px-1 duration-200 hover:border-gray-900">
      <button
        title="Decrement"
        className="flex items-center justify-center rounded p-2 duration-200 hover:bg-gray-100 hover:text-gray-900"
        onClick={() => removeItemFromCart(item.id)}
      >
        <PiMinus className="h-3.5 w-3.5" />
      </button>
      <span className="grid w-8 place-content-center font-medium">
        {getItemFromCart(item.id)?.quantity}
      </span>
      <button
        title="Decrement"
        className="flex items-center justify-center rounded p-2 duration-200 hover:bg-gray-100 hover:text-gray-900"
        onClick={() => addItemToCart(item, 1)}
      >
        <PiPlus className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}
