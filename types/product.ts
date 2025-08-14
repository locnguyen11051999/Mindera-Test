export interface Product {
  id: string;
  title: string;
  handle: string;
  description: string;
  images: ProductImage[];
  variants: ProductVariant[];
  priceRange: {
    minVariantPrice: {
      amount: string;
      currencyCode: string;
    };
    maxVariantPrice: {
      amount: string;
      currencyCode: string;
    };
  };
  totalInventory: number;
}

export interface ProductImage {
  id: string;
  url: string;
  altText: string | null;
}

export interface ProductVariant {
  id: string;
  title: string;
  price: {
    amount: string;
    currencyCode: string;
  };
  availableForSale: boolean;
  quantityAvailable: number;
}

export interface ProductsResponse {
  products: Product[];
  pageInfo: {
    hasNextPage: boolean;
    hasPreviousPage: boolean;
    startCursor: string | null;
    endCursor: string | null;
  };
}

export type SortKey = 'PRICE' | 'TITLE' | 'CREATED_AT';

export interface ProductFilters {
  first: number;
  after?: string;
  sortKey: SortKey;
  reverse: boolean;
}
