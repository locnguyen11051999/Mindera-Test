'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { getProducts } from '@/service/shopifyAdminAPI';

export type SortKey = 'title' | 'price' | 'created_at' | 'updated_at' | 'vendor';

interface Product {
  id: string;
  title: string;
  handle: string;
  description: string;
  vendor: string;
  productType: string;
  createdAt: string;
  updatedAt: string;
  tags: string[];
  images: Array<{
    id: string;
    url: string;
    altText: string;
    width: number;
    height: number;
  }>;
  variants: Array<{
    id: string;
    title: string;
    price: number;
    compareAtPrice: number | null;
    inventoryQuantity: number;
    availableForSale: boolean;
    sku: string;
    weight: number;
    weightUnit: string;
  }>;
  priceRange: {
    min: number;
    max: number;
  };
  totalInventory: number;
}

interface UseProductsConfig {
  initialSort?: { sortKey: SortKey; reverse: boolean };
  pageSize?: number;
}

interface UseProductsReturn {
  products: Product[];
  isLoading: boolean;
  isLoadingMore: boolean;
  error: string | null;
  hasNextPage: boolean;
  currentSort: { sortKey: SortKey; reverse: boolean };
  handleSort: (sortKey: SortKey, reverse: boolean) => void;
  handleLoadMore: () => void;
  handleRetry: () => void;
}

export const useProducts = (config: UseProductsConfig = {}): UseProductsReturn => {
  const {
    initialSort = { sortKey: 'price' as SortKey, reverse: false },
    pageSize = 12
  } = config;

  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [hasNextPage, setHasNextPage] = useState(false);
  const [endCursor, setEndCursor] = useState<string | null>(null);
  const [currentSort, setCurrentSort] = useState(initialSort);

  const fetchProductsRef = useRef<(reset?: boolean) => Promise<void>>(async () => {});

  fetchProductsRef.current = async (reset: boolean = false) => {
    const loadingState = reset ? setIsLoading : setIsLoadingMore;
    loadingState(true);
    setError(null);

    try {
      const after = reset ? null : endCursor;
      
      const result = await getProducts({
        sortBy: currentSort.sortKey,
        sortOrder: currentSort.reverse ? 'desc' : 'asc',
        limit: pageSize,
        after
      });

      if (result.success) {
        if (reset) {
          setProducts(result.products);
        } else {
          setProducts(prev => [...prev, ...result.products]);
        }

        setHasNextPage(result.pageInfo.hasNextPage);
        setEndCursor(result.pageInfo.endCursor);
      } else {
        setError(result.error || 'Failed to load products');
        setHasNextPage(false);
        setEndCursor(null);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load products');
      setHasNextPage(false);
      setEndCursor(null);
    } finally {
      loadingState(false);
    }
  };

  const handleSort = useCallback((sortKey: SortKey, reverse: boolean) => {
    setCurrentSort({ sortKey, reverse });
    setEndCursor(null);
  }, []);

  const handleRetry = useCallback(() => {
    fetchProductsRef.current?.(true);
  }, []);

  const handleLoadMore = useCallback(() => {
    if (!isLoadingMore && hasNextPage) {
      fetchProductsRef.current?.(false);
    }
  }, [isLoadingMore, hasNextPage]);

  useEffect(() => {
    fetchProductsRef.current?.(true);
  }, []);

  useEffect(() => {
    setEndCursor(null);
    fetchProductsRef.current?.(true);
  }, [currentSort.sortKey, currentSort.reverse]);

  return {
    products,
    isLoading,
    isLoadingMore,
    error,
    hasNextPage,
    currentSort,
    handleSort,
    handleLoadMore,
    handleRetry,
  };
};
