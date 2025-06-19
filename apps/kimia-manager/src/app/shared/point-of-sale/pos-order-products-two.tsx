'use client'

import Image from 'next/image'
import { PiMinus, PiPlus, PiTrash } from 'react-icons/pi'
import { Title } from 'rizzui'
import cn from '@core/utils/class-names'
import SimpleBar from '@core/ui/simplebar'
import { useAmountResolver } from '@/hooks/use-amount-resolver'
import { ArticleDepartment } from '@core/types/article-department'
import { useCart } from '@/store/quick-cart/cart.context'
import ArticleDefaultImage from '@/components/article-default-image'

export default function POSOrderProductsTwo(
    {
        className,
        showControls,
        itemClassName,
        simpleBarClassName,
        orderedItems
    }: {
        className?: string;
        itemClassName?: string;
        simpleBarClassName?: string;
        showControls?: boolean;
        orderedItems: ArticleDepartment[];
    }) {
    const { convertAmountCurrency } = useAmountResolver()
    const { clearItemFromCart } = useCart()

    return (
        <div className={className}>
            <SimpleBar
                className={cn('h-[calc(100vh_-_495px)] pb-3', simpleBarClassName)}
            >
                <div className="divide-y divide-gray-100">
                    {orderedItems.map((item: ArticleDepartment) => {
                        const image = item.article.image?.contentUrl || undefined
                        return (
                            <div key={item.id} className={cn('group py-5', itemClassName)}>
                                <div className="flex items-start pe-2">
                                    <figure
                                        className="relative aspect-square w-16 shrink-0 overflow-hidden rounded-lg bg-gray-100">
                                        {image ? (
                                            <Image
                                                src={image || ''}
                                                alt={`${item.name} thumbnail`}
                                                priority
                                                quality={90}
                                                sizes="(max-width: 768px) 100vw"
                                                className="h-full w-full object-cover"
                                                width={500}
                                                height={500}
                                            />
                                        ) : (
                                            <ArticleDefaultImage />
                                        )}

                                        {showControls && (
                                            <>
                                                <span
                                                    className="absolute inset-0 grid place-content-center bg-black/40 opacity-0 transition duration-300 group-hover:opacity-100" />
                                                <RemoveItem
                                                    article={item}
                                                    clearItemFromCart={clearItemFromCart}
                                                    className="absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2 transform rounded text-white opacity-0 transition duration-300 group-hover:opacity-100"
                                                />
                                            </>
                                        )}
                                    </figure>
                                    <div className="w-full truncate ps-3">
                                        <Title
                                            as="h3"
                                            className="mb-1 truncate font-inter text-sm font-semibold text-gray-900"
                                        >
                                            {item.name}
                                        </Title>
                                        <div className="flex items-end justify-between">
                                            <div className="flex flex-col gap-1">
                                                <div className="text-xs text-gray-500">
                                                    {convertAmountCurrency(item.salePrice, item.currency.code)} x{' '}
                                                    {item.quantity}
                                                </div>
                                                <div
                                                    className="flex items-center gap-3 whitespace-nowrap font-medium text-gray-900">
                                                    {convertAmountCurrency(item.salePrice * (item.quantity ?? 1), item.currency.code)}
                                                </div>
                                            </div>
                                            <QuantityControl item={item} />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )
                    })}
                </div>
            </SimpleBar>
        </div>
    )
}

function QuantityControl({ item }: { item: ArticleDepartment }) {
    const { removeItemFromActiveContainer, addItemToActiveContainer } = useCart()
    return (
        <div className="inline-flex items-center gap-2.5 text-xs">
            <button
                title="Decrement"
                className="grid h-7 w-7 place-content-center rounded-full bg-gray-50"
                onClick={() => removeItemFromActiveContainer(item, 1)}
            >
                <PiMinus className="h-3 w-3 text-gray-600" />
            </button>
            <span className="font-medium text-gray-900">{item.quantity}</span>
            <button
                title="Decrement"
                className="grid h-7 w-7 place-content-center rounded-full bg-gray-50"
                onClick={() => addItemToActiveContainer(item, 1)}
            >
                <PiPlus className="h-3 w-3 text-gray-600" />
            </button>
        </div>
    )
}

function RemoveItem(
    {
        article,
        className,
        clearItemFromCart
    }: {
        article: ArticleDepartment;
        clearItemFromCart: (id: number | string) => void;
        className?: string;
    }
) {
    return (
        <button className={className} onClick={() => clearItemFromCart(article.id)}>
            <PiTrash className="h-6 w-6" />
        </button>
    )
}
