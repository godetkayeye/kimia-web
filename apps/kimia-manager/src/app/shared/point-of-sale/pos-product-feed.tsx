'use client';

import { Empty, SearchNotFoundIcon, Text } from 'rizzui';
import { posFilterValue } from '@/app/shared/point-of-sale/pos-search';
import { useAtomValue } from 'jotai';
import { useTranslations } from "next-intl";
import cn from "@core/utils/class-names";
import { useSearchParams } from 'next/navigation';
import { useMemo } from 'react';
import { ArticleDepartment } from "@core/types/article-department";
import ArticleClassicCard from "@/components/atoms/article-classic-card";
import { useGetArticleDepartmentsQuery } from "@core/services/articleDepartmentQuery";
import { BarcodeScanner } from 'react-usb-barcode-scanner';
import useMember from '@/hooks/use-member'

export default function POSProductsFeed() {
  const t = useTranslations("");
  const searchText = useAtomValue(posFilterValue);
  const { currentDepartment } = useMember()
  const { isLoading, data: articles = [] } = useGetArticleDepartmentsQuery({});

  const searchParams = useSearchParams()
  const category = searchParams.get('category')

  const allFilteredArticles = useMemo(() => {
    let filteredArticles = articles as ArticleDepartment[];

    /*filteredArticles = filteredArticles
      .sort((a, b) => a.name.localeCompare(b.name))
      .filter((p) => p.article.isActive)*/


    if (searchText.length > 0) {
      filteredArticles = filteredArticles.filter((item: any) => {
        const label = item.name;
        return (
          label.match(searchText.toLowerCase()) ||
          (label.toLowerCase().match(searchText.toLowerCase()) && label)
        );
      });
    }

    if (category) {
      try {
        filteredArticles = filteredArticles.filter((item: ArticleDepartment) => item.article.categories.some(c => c.id == category))
      } catch {
      }
    }

    if (currentDepartment) {
      filteredArticles = filteredArticles.filter((article: ArticleDepartment) => article.department?.split('/').pop() == currentDepartment.id)
    }

    return filteredArticles
  }, [category, searchText, currentDepartment, articles])
  console.log(articles);

  const articlesClass = cn(
    "grid grid-cols-4 gap-x-4 gap-y-6 @md:grid-cols-[repeat(auto-fill,minmax(140px,1fr))]",
    "@xl:gap-x-6 @xl:gap-y-12 @4xl:grid-cols-[repeat(auto-fill,minmax(140px,1fr))]"
  )

  if (isLoading) {
    return (
      <div className={cn(articlesClass)}>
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
      <BarcodeScanner config={{
      debug: true,
      ignoreOnInput: false,
      historyLength: 0,
    }}/>
      
      {allFilteredArticles?.length ? (
        <div className={articlesClass}>
          {allFilteredArticles
            ?.map((article, index) => (
              <ArticleClassicCard key={index} article={article} />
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
