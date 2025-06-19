'use client';

import {Title, Text, Button} from 'rizzui';
import {PiMinus, PiPlus} from 'react-icons/pi';
import Image from 'next/image';
import {useAmountResolver} from "@/hooks/use-amount-resolver";
import cn from "@core/utils/class-names";
import {ArticleDepartment} from "@core/types/article-department";
import { useCart } from '@/store/quick-cart/cart.context'
import ArticleDefaultImage from "@/components/article-default-image";
import {useTranslations} from "next-intl";

interface ProductProps {
    article: ArticleDepartment;
    className?: string;
}

export default function ArticleClassicCard(
    {
        article,
        className,
    }: ProductProps) {

    const {
        isInCart, 
        activeCartId, 
        isActiveDepartment, 
        activeDepartmentId,
        isInDepartment,
        addItemToActiveContainer
    } = useCart();
    
    const t = useTranslations("");
    const {convertAmountCurrency} = useAmountResolver();

    // Déterminer si l'article est dans le conteneur actif (panier ou département)
    const isInActiveContainer = isActiveDepartment && activeDepartmentId
        ? isInDepartment(article.id, activeDepartmentId)
        : isInCart(article.id, activeCartId);

    const image = article.article.image?.contentUrl;

    return (
        <div className={cn('p-2', className!, isInActiveContainer ? 'bg-gray-300 bg-opacity-20 rounded-md' : '')}>
            <div className="relative">
                <div className="relative mx-auto aspect-square w-full overflow-hidden rounded-lg bg-gray-100">
                    {
                        image ? (
                            <Image
                                src={image}
                                alt={`${article.name} thumbnail`}
                                priority
                                quality={90}
                                sizes="(max-width: 768px) 100vw"
                                className="h-full w-full object-cover"
                                width={500}
                                height={500}
                            />
                        ) : (
                            <ArticleDefaultImage/>
                        )
                    }
                </div>
                {article.isPromote ? (
                    <Text
                        as="span"
                        className={cn("absolute right-1 top-1 bg-green-600/50 px-1 text-[8px]",
                            "text-white font-bold shadow-sm rounded-lg"
                        )}
                    >
                        {t("pos.discount")}
                    </Text>
                ) : null}
            </div>

            <div className="pt-3">
                <Title as="h6" className="text-sm truncate font-medium">
                    {article.name}
                </Title>
                <div className="items-center text-gray-800">
                    <div>
                        {convertAmountCurrency(article.salePrice, article.currency.code)}
                    </div>
                    {article.isPromote ? (
                        <del className="text-[10px] text-gray-500">
                            {convertAmountCurrency(article.basePrice, article.currency.code)}
                        </del>
                    ): <div className="h-5" />}
                </div>
                <div className="mt-2">
                    {isInActiveContainer ? (
                        <QuantityControl item={article} />
                    ) : (
                        <Button
                            onClick={() => addItemToActiveContainer(article, 1)}
                            className="w-full"
                            variant="outline"
                        >
                            {t("pos.select")}
                        </Button>
                    )}
                </div>
            </div>
        </div>
    );
}

function QuantityControl({item}: { item: ArticleDepartment }) {
    const {
        getItemFromCart,
        activeCartId,
        isActiveDepartment,
        activeDepartmentId,
        getItemFromDepartment,
        addItemToActiveContainer,
        removeItemFromActiveContainer
    } = useCart();

    // Obtenir la quantité de l'article dans le conteneur actif
    const getQuantity = () => {
        if (isActiveDepartment && activeDepartmentId) {
            const deptItem = getItemFromDepartment(item.id, activeDepartmentId);
            return deptItem?.quantity || 0;
        } else {
            const cartItem = getItemFromCart(item.id, activeCartId);
            return cartItem?.quantity || 0;
        }
    };

    return (
        <div
            className="flex h-10 w-full items-center justify-between rounded-md border px-1 duration-200 border-primary hover:border-gray-900">
            <button
                title="Decrement"
                className="flex items-center justify-center rounded p-2 duration-200 hover:bg-gray-100 hover:text-gray-900"
                onClick={() => removeItemFromActiveContainer(item, 1)}
            >
                <PiMinus className="h-3.5 w-3.5"/>
            </button>
            <span className="grid w-8 place-content-center font-medium">
                {getQuantity()}
            </span>
            <button
                title="Increment"
                className="flex items-center justify-center rounded p-2 duration-200 hover:bg-gray-100 hover:text-gray-900"
                onClick={() => addItemToActiveContainer(item, 1)}
            >
                <PiPlus className="h-3.5 w-3.5"/>
            </button>
        </div>
    );
}
