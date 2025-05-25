'use client';
import Link from 'next/link';
import Image from 'next/image';
import { Title, Text } from 'rizzui';
import cn from '../../utils/class-names';
import WishlistButton from '../wishlist-button';
import { generateSlug } from '@/utils/generate-slug.ts';
import ColorSwatch from '../../utils/color-swatch';
import { TProduct as ArticleDepartment } from '@/types';
import { toCurrency } from '@/utils/to-currency.ts';
import { useAmountResolver } from "@/hooks/use-amount-resolver.ts";

interface ProductProps {
  product: ArticleDepartment;
  className?: string;
  routes: any;
}

export default function ArticleModernCard({
  product,
  className,
  routes,
}: ProductProps) {
  const {
    name,
    amount,
    currency,
  } = product;

  const { convertAmountCurrency } = useAmountResolver();
  const image = product.article.thumbnails?.length ? product.article.thumbnails[0] : undefined

  return (
    <div className={cn(className ?? "")}>
      <div className="relative">
        <div className="relative mx-auto aspect-[4/5.06] w-full overflow-hidden rounded-lg bg-gray-100">

          {
            image?.name ? (
              <Image
                src={image.name}
                alt={name}
                fill
                priority
                quality={90}
                sizes="(max-width: 768px) 100vw"
                className="h-full w-full object-cover"
              />
            ) : null
          }
        </div>
        <WishlistButton className="absolute end-3 top-3" />
      </div>

      <div className="pt-3">
        <span
          // href={routes.eCommerce.productDetails(
          //   String(slug ?? generateSlug(name))
          // )}
        >
          <Title
            as="h6"
            className="mb-1 truncate font-semibold transition-colors hover:text-primary"
          >
            {name}
          </Title>
        </span>

        <Text as="p" className="truncate">
          {/* {description ?? ""} */}
        </Text>
        <div className="mt-2 flex items-center font-semibold text-gray-900">
          {convertAmountCurrency(Number(amount), currency?.min)}
          {/* {saleAmount && (
            <del className="ps-1.5 text-[13px] font-normal text-gray-500">
              {convertAmountCurrency(Number(saleAmount), currency?.min)}
            </del>
          )} */}
        </div>

        {/* {colors?.length ? <ColorSwatch colors={product?.colors} /> : null} */}
      </div>
    </div>
  );
}
