import { generateSlug } from "@core/utils/generate-slug";
import {CartItem} from "@core/types";
import {ProductColor, TProduct} from "@/types";

interface CartProduct extends Omit<TProduct, 'colors' | 'sizes'> {
  color: ProductColor;
  size: number;
}

export function generateCartProduct(product: CartProduct): CartItem {
  return {
    id: product?.id,
    name: product?.name,
    slug: generateSlug(product?.name),
    image: '',
    price: product?.amount,
    quantity: 1,
    size: product.size,
    color: product.color,
  };
}
