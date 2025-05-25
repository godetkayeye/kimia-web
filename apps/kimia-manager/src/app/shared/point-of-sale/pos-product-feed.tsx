'use client';

import { Empty, SearchNotFoundIcon } from 'rizzui';
import { posFilterValue } from '@/app/shared/point-of-sale/pos-search';
import { useAtomValue } from 'jotai';
import { useTranslations } from "next-intl";
import { useGetArticlesQuery } from '@core/services/articleQuery';
import { useSelector } from 'react-redux';
import cn from "@core/utils/class-names";
import { useSearchParams } from 'next/navigation';
import { useMemo } from 'react';
import {Department} from "@core/types/department";
import {RootState} from "@/store";
import {ArticleDepartment} from "@core/types/article-department";
import ProductClassicCard from "@/components/atoms/product-classic-card";
import {useGetArticleDepartmentsQuery} from "@core/services/articleDepartmentQuery";

export default function POSProductsFeed() {
  const t = useTranslations("");
  const searchText = useAtomValue(posFilterValue);
  const department: Department | null = useSelector((state: RootState) => state.selections.selectedDepartment)
  const { isLoading, data: articles } = useGetArticleDepartmentsQuery({'department': department?.id})

  const searchParams = useSearchParams()
  const category = searchParams.get('category')

  const allFilteredProducts = useMemo(() => {
    let filteredProducts = [...(articles ?? [])] as ArticleDepartment[]
    filteredProducts = filteredProducts
      .sort((a, b) => a.name.localeCompare(b.name))
      .filter((p) => p.article.isActive)

    if (searchText.length > 0) {
      filteredProducts = filteredProducts.filter((item: any) => {
        const label = item.name;
        return (
          label.match(searchText.toLowerCase()) ||
          (label.toLowerCase().match(searchText.toLowerCase()) && label)
        );
      });
    }

    if (category) {
      try {
        const id = parseInt(category)
        filteredProducts = filteredProducts.filter((item: ArticleDepartment) => item.article.collections.some(c => c.id == id))
      } catch {
      }
    }

    if (department) {
      filteredProducts = filteredProducts.filter((product) => product.department.id == department.id)
    }

    return filteredProducts
  }, [category, searchText, department, articles])

  const productClass = cn(
    "grid grid-cols-4 gap-x-4 gap-y-6 @md:grid-cols-[repeat(auto-fill,minmax(140px,1fr))]",
    "@xl:gap-x-6 @xl:gap-y-12 @4xl:grid-cols-[repeat(auto-fill,minmax(140px,1fr))]"
  )

  if (isLoading) {
    return (
      <div className={cn(productClass)}>
        {[...Array(10)].map((_, index) => (
          <div className="w-full" key={index.valueOf()}>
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
      {allFilteredProducts?.length ? (
        <div className={productClass}>
          {allFilteredProducts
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
