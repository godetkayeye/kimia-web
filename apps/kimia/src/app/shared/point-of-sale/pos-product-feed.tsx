'use client';

import { Empty, SearchNotFoundIcon } from 'rizzui';
import ProductClassicCard from '@/components/cards/product-classic-card';
import { posFilterValue } from '@/app/shared/point-of-sale/pos-search';
import { useAtomValue } from 'jotai';
import { useTranslations } from "next-intl";
import { useGetArticlesQuery } from '@/services/articlesQuery';
import { Department, TProduct } from '@/types';
import { useSelector } from 'react-redux';
import { RootState } from '@/store';
import cn from "@/utils/class-names.ts";

export default function POSProductsFeed() {
  const t = useTranslations();
  const searchText = useAtomValue(posFilterValue);
  const department: Department | null = useSelector((state: RootState) => state.departmentsReducer.current)
  const { isLoading, data: articles } = useGetArticlesQuery(department?.id)
  let filteredProducts = [...(articles ?? [])] as TProduct[]
  filteredProducts = filteredProducts.sort((a, b) => a.name.localeCompare(b.name))

  if (searchText.length > 0) {
    filteredProducts = filteredProducts.filter((item: any) => {
      const label = item.name;
      return (
        label.match(searchText.toLowerCase()) ||
        (label.toLowerCase().match(searchText.toLowerCase()) && label)
      );
    });
  }

  const productClass = cn(
    "grid grid-cols-2 gap-x-4 gap-y-6 @md:grid-cols-[repeat(auto-fill,minmax(210px,1fr))]",
    "@xl:gap-x-6 @xl:gap-y-12 @4xl:grid-cols-[repeat(auto-fill,minmax(270px,1fr))]"
  )

  if (isLoading) {
    return (
      <div className={cn(productClass)}>
        {[...Array(10)].map(i => (
          <div className="w-full" key={i}>
            <div className={cn(
              "group hover:shadow transition duration-150 ease-in-out border hover:border-gray-300",
              "dark:hover:border-gray-800 dark:border dark:border-gray-600 w-full h-full rounded-2xl overflow-hidden",
              "h-[230px] w-[(max-width: 768px) 100vw] rounded-md animate-pulse bg-gray-300"
            )} />
          </div>
        ))}
      </div>
    )
  }

  return (
    <>
      {filteredProducts?.length ? (
        <div className={productClass}>
          {filteredProducts
            ?.map((product) => (
              <ProductClassicCard key={product.id} product={product} />
            ))}
        </div>
      ) : (
        <Empty
          image={<SearchNotFoundIcon />}
          text={t("pos.empty")}
          className="h-full justify-center"
        />
      )}
    </>
  );
}
