"use client";

import {RootState} from "@/store";
import {useCart} from "@/store/quick-cart/cart.context";
import {CartTotal, Combination, Currency, TProduct as Product} from "@/types";
import cn from "@core/utils/class-names";
import Image from "next/image";
import {useMemo} from "react";
import {PiMinus, PiPlus} from "react-icons/pi";
import {useSelector} from "react-redux";
import {Title} from "rizzui";
import {useAmountResolver} from "@core/hooks/use-amount-resolver.ts";

export default function PosOrderGroupedProducts(
    {
        cartTotal,
    }: {
        cartTotal: CartTotal
    }) {
    const currency: Currency = useSelector((state: RootState) => state.currencies.current);
    const {convertAmountCurrency} = useAmountResolver()

    const groupedCombinations = useMemo(() => {
        const combinationMap = new Map<string, Combination>();

        cartTotal.combinations.forEach((combination) => {
            const key = combination.productDetails
                .flatMap((p) => p.id)
                .sort()
                .join(',');

            if (combinationMap.has(key)) {
                const existingCombination = combinationMap.get(key)!;
                combinationMap.set(key, {
                    ...existingCombination,
                    quantity: (existingCombination.quantity ?? 0) + 1,
                });
            } else {
                combinationMap.set(key, {...combination, quantity: 1});
            }
        });

        return Array.from(combinationMap.values());
    }, [cartTotal]);


    return (
        <div className="w-full flex flex-col gap-5">
            {
                !!groupedCombinations.length && (
                    groupedCombinations.map((combination, index) => {
                        const {productDetails} = combination
                        return (
                            <div className="w-full border-b pb-3" key={index.valueOf()}>
                                <div className="w-full flex items-center">
                                    {
                                        productDetails.map((product, index) => {
                                            const image = product.article.thumbnails?.length ? product.article.thumbnails[0] : undefined;
                                            if (!image) return null;
                                            return (
                                                <Image
                                                    key={index}
                                                    src={image.name}
                                                    alt={product.name}
                                                    priority
                                                    sizes="(max-width: 768px) 100vw"
                                                    className="w-12 h-12 rounded-full object-center object-cover"
                                                    width={image.size ?? 500}
                                                    height={image.size ?? 500}
                                                    style={{
                                                        transform: `translateX(${-index * 15}px)`,
                                                    }}
                                                />
                                            );
                                        })
                                    }

                                </div>
                                <Title
                                    as="h3"
                                    className="mb-2 truncate font-inter text-sm font-bold text-gray-900"
                                >
                                    {combination.productDetails.flatMap(p => p.name).join(' + ')}
                                </Title>
                                <div className="w-full flex items-center justify-between">
                                    <div className="w-full flex items-center gap-3">
                                        <div className="text-xs font-medium text-gray-900">
                                            {convertAmountCurrency(combination.combinationPrice, combination.combinationCurrency.min)} x{' '}
                                            {combination.quantity ?? 1}
                                        </div>
                                        <GroupedQuantityControl
                                            group={combination}
                                            quantity={combination.quantity ?? 1}
                                        />
                                    </div>
                                    <div className="flex items-center gap-3 whitespace-nowrap font-medium text-gray-700">
                                        {
                                            convertAmountCurrency(combination.combinationPrice * (combination.quantity ?? 1), combination.combinationCurrency.min)
                                        }
                                    </div>
                                </div>
                            </div>
                        )
                    })
                )
            }
            {
                !!cartTotal.remainingProducts && (
                    cartTotal.remainingProducts.map((item) => {
                        const image = item.article.thumbnails?.length ? item.article.thumbnails[0] : undefined
                        return (
                            <div
                                key={item.id}
                                className={cn(
                                    'group w-full border-b pb-3 relative flex items-center justify-between',
                                )}
                            >
                                <div className="flex items-start">
                                    <figure
                                        className="relative aspect-square w-16 shrink-0 overflow-hidden rounded-lg bg-gray-100">
                                        {
                                            image?.name ? (
                                                <Image
                                                    src={image.name}
                                                    alt={item.name}
                                                    priority
                                                    sizes="(max-width: 768px) 100vw"
                                                    className="h-full w-full object-cover"
                                                    width={image.size ?? 500}
                                                    height={image.size ?? 500}
                                                />
                                            ) : null
                                        }
                                    </figure>
                                    <div className="ps-3">
                                        <Title
                                            as="h3"
                                            className="mb-2 truncate font-inter text-sm font-bold text-gray-900"
                                        >
                                            {item.name}
                                        </Title>
                                        <div className="mb-2 text-xs font-medium text-gray-900">
                                            {convertAmountCurrency(item.amount, currency.min)} x{' '}
                                            {item.quantity}
                                        </div>
                                        <QuantityControl item={item}/>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3 whitespace-nowrap font-medium text-gray-700">
                                    {convertAmountCurrency(item.amount * (item.quantity ?? 1), currency.min)}
                                </div>
                            </div>
                        )
                    })
                )
            }
        </div>
    );
}

function GroupedQuantityControl({group, quantity}: { group: any, quantity: number }) {
    const {removeItemFromCart, addItemToCart} = useCart()

    return (
        <div className="inline-flex items-center gap-2.5 text-xs">
            <button
                title="Decrement"
                className="grid h-7 w-7 place-content-center rounded-full bg-gray-100"
                onClick={() => {
                    (group.productDetails as Product[]).forEach(p => removeItemFromCart(p.id))
                }}
            >
                <PiMinus className="h-3 w-3 text-gray-600"/>
            </button>
            <span className="font-medium text-gray-900">{quantity}</span>
            <button
                title="Decrement"
                className="grid h-7 w-7 place-content-center rounded-full bg-gray-100"
                onClick={() => {
                    (group.productDetails as Product[]).forEach(p => addItemToCart(p, 1))
                }}
            >
                <PiPlus className="h-3 w-3 text-gray-600"/>
            </button>
        </div>
    )
}

function QuantityControl({item}: { item: Product }) {
    const {removeItemFromCart, addItemToCart} = useCart();
    return (
        <div className="inline-flex items-center gap-2.5 text-xs">
            <button
                title="Decrement"
                className="grid h-7 w-7 place-content-center rounded-full bg-gray-100"
                onClick={() => removeItemFromCart(item.id)}
            >
                <PiMinus className="h-3 w-3 text-gray-600"/>
            </button>
            <span className="font-medium text-gray-900">{item.quantity}</span>
            <button
                title="Decrement"
                className="grid h-7 w-7 place-content-center rounded-full bg-gray-100"
                onClick={() => addItemToCart(item, 1)}
            >
                <PiPlus className="h-3 w-3 text-gray-600"/>
            </button>
        </div>
    );
}
