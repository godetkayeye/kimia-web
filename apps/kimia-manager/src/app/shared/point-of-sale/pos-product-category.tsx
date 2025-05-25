import { useEffect, useRef, useState } from 'react';
import { Button } from 'rizzui';
import cn from '@core/utils/class-names';
import {
  filterOptions,
} from '@/app/shared/point-of-sale/pos-category-utils';
import { useElementRePosition } from '@core/hooks/use-element-reposition';
import { useTranslations } from "next-intl";
import { useGetArticleCategoriesQuery } from '@core/services/articleCategoryQuery';
import { Category } from '@core/types/category';
import { useRouter, useSearchParams } from 'next/navigation';
import { routes } from '@core/config/routes';
import {ArticleCategory} from "@core/types/article-category";

function getIndexByValue(arr: any[], value: number) {
  return arr.findIndex((item) => item.value === value);
}

export default function POSProductCategory() {
  const { isLoading, data: categories } = useGetArticleCategoriesQuery({})
  const t = useTranslations();
  const ref = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const { isScrollableToLeft, isScrollableToRight } = useElementRePosition({
    ref,
    activeTab: activeIndex,
  });
  const searchParams = useSearchParams()
  const currentCategory = searchParams.get('category')

  const router = useRouter()

  function handleReset(i: number) {
    router.push(routes.pos.index)
    setActiveIndex(i);
  }

  function handleFilter(value: number | string, i: number) {
    router.push(`${routes.pos.index}?category=${value}`)
    setActiveIndex(i);
  }

  useEffect(() => {
    if (!currentCategory) {
      setActiveIndex(0);
    } else {
      setActiveIndex(getIndexByValue(filterOptions, parseInt(currentCategory)) + 1);
    }
  }, [currentCategory]);

  return (
    <>
      <div
        ref={ref}
        className="flex w-full items-center gap-2.5 overflow-x-auto pb-[2px] [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        <Button
          onClick={() => handleReset(0)}
          variant={currentCategory ? 'outline' : 'solid'}
          className={cn('z-1 relative flex shrink-0 gap-1.5')}
        >
          {t("pos.category.all")}
        </Button>
        {
          isLoading ? (
            Array.from({ length: 10 }).map((_, index) => {
              return (
                <div className="w-28 h-10 rounded-md bg-gray-200 animate-pulse" key={index.valueOf()}></div>
              )
            })
          ) : (
            (categories ?? []).map((category: ArticleCategory, index: number) => {
              const isCurrent = currentCategory === category.id
              return (
                <Button
                  key={index.valueOf()}
                  variant={isCurrent ? 'solid' : 'outline'}
                  className={cn(
                    'inline-flex shrink-0 gap-1.5 scroll-smooth focus-visible:border-0 focus-visible:ring-0 active:ring-0 focus-visible:enabled:border-0',
                    isCurrent && 'relative z-10'
                  )}
                  onClick={() => handleFilter(category.id, index + 1)}
                >
                  {category.name}
                </Button>
              )
            })
          )
        }
      </div>

      <span
        className={cn(
          'invisible absolute start-0 top-0 z-[2] h-full w-10 bg-gradient-to-r from-gray-0 via-gray-0/70 to-transparent opacity-0 duration-200 dark:from-gray-50 dark:via-gray-50/70 rtl:bg-gradient-to-l',
          isScrollableToLeft && 'visible opacity-100'
        )}
      />
      <span
        className={cn(
          'invisible absolute end-0 top-0 z-[2] h-full w-10 bg-gradient-to-l from-gray-0 via-gray-0/70 to-transparent opacity-0 duration-200 dark:from-gray-50 dark:via-gray-50/70 rtl:bg-gradient-to-r',
          isScrollableToRight && 'visible opacity-100'
        )}
      />
    </>
  );
}
