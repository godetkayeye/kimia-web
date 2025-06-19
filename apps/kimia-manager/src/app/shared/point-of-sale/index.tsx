'use client'

import POSProductCategory from '@/app/shared/point-of-sale/pos-product-category'
import POSArticlesFeed from '@/app/shared/point-of-sale/pos-product-feed'
import PostSidebar from './pos-sidebar'
import cn from '@core/utils/class-names'
import { useCart } from '@/store/quick-cart/cart.context'

export default function POSPageView() {
    const { items } = useCart()

    return (
        <div className="grid grid-cols-12 gap-6 pb-10 @container xl:min-h-[745px]">
            <div
                className={cn(
                    'col-span-full',
                    !!items?.length && 'xl:col-span-8 2xl:col-span-9'
                )}
            >
                <div
                    className="sticky mb-6 flex items-center justify-between gap-3 xl:top-[74px] 2xl:top-[88px] z-[1] bg-gray-0/95 p-4 backdrop-blur-xl dark:bg-gray-50/50">
                    <POSProductCategory />
                </div>
                <POSArticlesFeed />
            </div>
            {!!items?.length && (
                <aside
                    className="sticky hidden self-start rounded-lg border border-muted xl:top-24 xl:col-span-4 xl:block 2xl:top-[98px] 2xl:col-span-3">
                    <PostSidebar
                        orderedItems={items}
                        simpleBarClassName="pe-3 xl:pe-7"
                    />
                </aside>
            )}
        </div>
    )
}
