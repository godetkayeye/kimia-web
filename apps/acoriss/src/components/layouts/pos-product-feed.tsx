'use client';

import {Empty, SearchNotFoundIcon} from 'rizzui';
import {useAtomValue} from 'jotai';
import {useGetArticlesQuery} from '@/services/articlesQuery';
import {useSelector} from 'react-redux';
import {RootState} from '@/store';
import cn from "@/utils/class-names";
import {useSearchParams} from 'next/navigation';
import {useMemo} from 'react';
import {posFilterValue} from '../atoms/pos-search';
import {Department, TProduct} from '@/utils/types';
import InvoicePreview from '../atoms/invoice-preview';
import ProductClassicCard from '../atoms/product-classic-card';

export default function POSProductsFeed() {
    const searchText = useAtomValue(posFilterValue);
    const department: Department | null = useSelector((state: RootState) => state.departments.selected)
    const {isLoading, data} = useGetArticlesQuery(department?.id)
    const articles = useMemo(() => {
        return data?.articles ?? []
    }, [data])

    const searchParams = useSearchParams()
    const category = searchParams.get('category')

    const allFilteredProducts = useMemo(() => {
        let filteredProducts = [...(articles ?? [])] as TProduct[]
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
                filteredProducts = filteredProducts.filter((item: TProduct) => item.article.collections.some(c => c.id == id))
            } catch {
            }
        }

        // if (department) {
        //   filteredProducts = filteredProducts.filter((product) => product.department.id == department.id)
        // }

        return filteredProducts
    }, [category, searchText, articles])

    const productClass = cn(
        "grid grid-cols-4 @md:grid-cols-[repeat(auto-fill,minmax(140px,1fr))]",
        "@4xl:grid-cols-[repeat(auto-fill,minmax(140px,1fr))]"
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
                        )}/>
                    </div>
                ))}
            </div>
        )
    }

    return (
        <>
            <InvoicePreview/>
            {allFilteredProducts?.length ? (
                <div className={'grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6'}>
                    {allFilteredProducts
                        ?.map((product) => (
                            <ProductClassicCard key={product.id} product={product}/>
                        ))}
                </div>
            ) : (
                <Empty
                    image={<SearchNotFoundIcon/>}
                    text={"Vide!"}
                    className="h-full justify-center"
                />
            )}
        </>
    );
}
