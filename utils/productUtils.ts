import { Product } from "@/types/product";

// Constants
export const DEFAULT_IMAGE_URL = 'https://cdn.shopify.com/s/files/1/0533/2089/files/placeholder-images-image_large.png?v=1530129081';
export const LOW_INVENTORY_THRESHOLD = 10;

// Product utilities
export const getProductImageUrl = (product: Product): string => {
  return product.images && product.images.length > 0
    ? product.images[0].url
    : DEFAULT_IMAGE_URL;
};

export const getProductPriceInfo = (product: Product) => {
  // Handle different price range formats
  let minPrice: number;
  let maxPrice: number;

  // Check if using server format (min/max) or frontend format (minVariantPrice/maxVariantPrice)
  if ('min' in product.priceRange && 'max' in product.priceRange) {
    // Server format - prices are in cents, convert to dollars
    minPrice = (product.priceRange as any).min / 100;
    maxPrice = (product.priceRange as any).max / 100;
  } else {
    // Frontend/Storefront format - prices are already in dollars
    minPrice = parseFloat(product.priceRange.minVariantPrice.amount);
    maxPrice = parseFloat(product.priceRange.maxVariantPrice.amount);
  }

  const currency = product.priceRange.minVariantPrice?.currencyCode || 'USD';

  let priceDisplay: string;
  let priceColor = 'text.primary';

  if (minPrice === maxPrice) {
    priceDisplay = `$${minPrice.toFixed(2)}`;
  } else {
    priceDisplay = `$${minPrice.toFixed(2)} - $${maxPrice.toFixed(2)}`;
  }

  const isOnSale = product.variants.some(variant => {
    let variantPrice: number;
    let comparePrice: number | null = null;

    if (typeof variant.price === 'number') {
      variantPrice = variant.price;
      comparePrice = (variant as any).compareAtPrice;
    } else {
      variantPrice = parseFloat(variant.price.amount);
      comparePrice = null;
    }

    return comparePrice && comparePrice > variantPrice;
  });

  if (isOnSale) {
    priceColor = 'error.main';
  }

  return {
    priceDisplay,
    priceColor,
    isOnSale,
    minPrice,
    maxPrice,
    currency,
  };
};

export const isLowInventory = (product: Product): boolean => {
  return product.totalInventory > 0 && product.totalInventory < LOW_INVENTORY_THRESHOLD;
};