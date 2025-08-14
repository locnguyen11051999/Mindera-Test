import { Request, Response } from 'express';

export interface ShopifyImage {
  id: string;
  url: string;
  altText: string | null;
  width: number;
  height: number;
}

export interface ShopifyVariant {
  id: string;
  title: string;
  price: number;
  compareAtPrice: number | null;
  inventoryQuantity: number;
  availableForSale: boolean;
  sku: string | null;
  weight: number;
  weightUnit: string;
}

export interface ShopifyProduct {
  id: string;
  title: string;
  handle: string;
  description: string;
  vendor: string;
  productType: string;
  createdAt: string;
  updatedAt: string;
  tags: string[];
  images: ShopifyImage[];
  variants: ShopifyVariant[];
  priceRange: {
    min: number;
    max: number;
  };
  totalInventory: number;
}

export interface GetProductsOptions {
  sortBy?: 'title' | 'price' | 'created_at' | 'updated_at' | 'vendor';
  sortOrder?: 'asc' | 'desc';
  limit?: number;
  after?: string | null;
}

export interface ProductsResponse {
  success: boolean;
  data: ShopifyProduct[];
  pageInfo: {
    hasNextPage: boolean;
    hasPreviousPage: boolean;
    startCursor: string | null;
    endCursor: string | null;
  };
}

export interface ErrorResponse {
  success: false;
  message: string;
  error?: string;
}

export interface TypedRequest<T = any> extends Request {
  body: T;
}

export interface TypedResponse<T = any> extends Response {
  json: (body: T) => this;
}
