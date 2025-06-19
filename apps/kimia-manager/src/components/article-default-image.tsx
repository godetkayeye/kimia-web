import React from "react";
import Image from "next/image";
import cn from "@core/utils/class-names";


export default function ArticleDefaultImage({
  sizes = "(max-width: 768px) 100vw",
  className = "h-full w-full object-cover",
} : {
  sizes?: string;
  className?: string;
}) {

  return (
      <div className={cn('relative mx-auto aspect-square w-full overflow-hidden rounded-lg bg-gray-100', className)}>
        <Image
          src={'/img/product.png'}
          alt={'Default image product'}
          fill
          priority
          quality={90}
          sizes={sizes}
          className="h-full w-full object-contain"
        />
      </div>
  );
}
