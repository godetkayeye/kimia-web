import Link from 'next/link';
import Image from 'next/image';
import WishlistButton from '../wishlist-button';
import { generateSlug } from '@/utils/generate-slug';
import { Title, Text } from 'rizzui';
import { useAmountResolver } from "@/hooks/use-amount-resolver.ts";
import { TProduct as ArticleDepartment } from "@/types";

interface ProductProps {
  product: ArticleDepartment;
  className?: string;
  routes: any;
}

export default function ProductMinimalCard({
  product,
  className,
  routes,
}: ProductProps) {
  const {
    // slug,
    name,
    // description,
    amount,
    // saleAmount,
    // colors = [],
    currency
  } = product;

  const { convertAmountCurrency } = useAmountResolver();
  const image = product.article.thumbnails?.length ? product.article.thumbnails[0] : undefined

  return (
    <div className={className ?? ""}>
      <div className="relative">
        <div className="relative mx-auto aspect-[4/5.06] w-full bg-gray-100">
          {
            image?.name ? (
              <Image
                src={image.name}
                alt={name}
                fill
                priority
                quality={90}
                placeholder="blur"
                sizes="(max-width: 768px) 100vw"
                blurDataURL={`/_next/image?url=${image.name}&w=10&q=1`}
                className="h-full w-full object-cover"
              />
            ) : null
          }
        </div>
        <WishlistButton className="absolute end-3 top-3" />
      </div>

      <div className="pt-3.5">
        <div className="pb-1 font-medium text-red-dark">Just In</div>
        <span
          // href={routes.eCommerce.productDetails(
          //   String(slug ?? generateSlug(name))
          // )}
        >
          <Title
            as="h6"
            className="mb-0.5 truncate font-semibold transition-colors hover:text-primary"
          >
            {name}
          </Title>
        </span>
        <Text as="p" className="mb-1 truncate">
          {/* {description ?? ""} */}
        </Text>

        {/* {colors?.length ? (
          <div className="text-sm text-gray-500">
            {colors?.length} {colors?.length > 1 ? 'Colors' : 'Color'}
          </div>
        ) : null} */}

        <div className="mt-3.5 flex items-center font-semibold text-gray-900">
          {convertAmountCurrency(Number(amount), currency?.min)}
          {/* {saleAmount && (
            <del className="ps-1.5 text-[13px] font-normal text-gray-500">
              {convertAmountCurrency(Number(saleAmount), currency?.min)}
            </del>
          )} */}
        </div>
      </div>
    </div>
  );
}
