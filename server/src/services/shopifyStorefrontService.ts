import axios, { AxiosInstance } from 'axios';
import { ShopifyProduct, GetProductsOptions } from '../types';
import { GET_PRODUCTS_QUERY } from '../graphql/queries';
import { SORT_KEY_MAP, DEFAULT_SORT_KEY, DEFAULT_SORT_ORDER, DEFAULT_LIMIT, MAX_LIMIT } from '../constants/shopify';

export interface GetProductsResult {
  products: ShopifyProduct[];
  pageInfo: {
    hasNextPage: boolean;
    hasPreviousPage: boolean;
    startCursor: string | null;
    endCursor: string | null;
  };
}

export class ShopifyStorefrontService {
  private client: AxiosInstance;

  constructor() {
    const shopDomain = process.env.SHOPIFY_SHOP_DOMAIN!;
    const storefrontAccessToken = process.env.SHOPIFY_STOREFRONT_ACCESS_TOKEN!;
    const apiVersion = process.env.SHOPIFY_API_VERSION || '2024-01';
    
    if (!shopDomain || !storefrontAccessToken) {
      throw new Error('Missing Shopify credentials: SHOPIFY_SHOP_DOMAIN and SHOPIFY_STOREFRONT_ACCESS_TOKEN are required');
    }
    
    this.client = axios.create({
      baseURL: `https://${shopDomain}.myshopify.com/api/${apiVersion}/graphql.json`,
      headers: {
        'X-Shopify-Storefront-Access-Token': storefrontAccessToken,
        'Content-Type': 'application/json',
      },
      timeout: 30000,
    });
  }

  async getProducts(options: GetProductsOptions = {}): Promise<GetProductsResult> {
    const {
      sortBy = DEFAULT_SORT_KEY,
      sortOrder = DEFAULT_SORT_ORDER,
      limit = DEFAULT_LIMIT,
      after = null
    } = options;

    const sortKey = SORT_KEY_MAP[sortBy as keyof typeof SORT_KEY_MAP] || DEFAULT_SORT_KEY;
    const reverse = sortOrder === 'desc';

    const variables = {
      first: Math.min(limit, MAX_LIMIT),
      after,
      sortKey,
      reverse
    };

    try {
      const response = await this.client.post('', {
        query: GET_PRODUCTS_QUERY,
        variables
      });

      const data = response.data.data?.products;
      if (!data) {
        return {
          products: [],
          pageInfo: {
            hasNextPage: false,
            hasPreviousPage: false,
            startCursor: null,
            endCursor: null
          }
        };
      }

      const products = data.edges?.map((edge: any) => this.transformProduct(edge.node)) || [];
      
      return {
        products,
        pageInfo: {
          hasNextPage: data.pageInfo?.hasNextPage || false,
          hasPreviousPage: data.pageInfo?.hasPreviousPage || false,
          startCursor: data.pageInfo?.startCursor || null,
          endCursor: data.pageInfo?.endCursor || null
        }
      };
    } catch (error) {
      console.error('Storefront API Error:', error);
      throw new Error('Failed to fetch products');
    }
  }

  private transformProduct(product: any): ShopifyProduct {
    return {
      id: product.id.replace('gid://shopify/Product/', ''),
      title: product.title,
      handle: product.handle,
      description: product.description || '',
      vendor: product.vendor || '',
      productType: product.productType || '',
      createdAt: product.createdAt,
      updatedAt: product.updatedAt,
      tags: product.tags || [],
      images: (product.images?.edges || []).map((edge: any) => ({
        id: edge.node.id.replace('gid://shopify/ProductImage/', ''),
        url: edge.node.url,
        altText: edge.node.altText || '',
        width: edge.node.width,
        height: edge.node.height
      })),
      variants: (product.variants?.edges || []).map((edge: any) => ({
        id: edge.node.id.replace('gid://shopify/ProductVariant/', ''),
        title: edge.node.title,
        price: parseFloat(edge.node.price?.amount || '0'),
        compareAtPrice: edge.node.compareAtPrice ? parseFloat(edge.node.compareAtPrice.amount) : null,
        inventoryQuantity: edge.node.quantityAvailable || 0,
        availableForSale: edge.node.availableForSale || false,
        sku: edge.node.sku || '',
        weight: edge.node.weight || 0,
        weightUnit: edge.node.weightUnit || 'kg'
      })),
      priceRange: {
        min: parseFloat(product.priceRange?.minVariantPrice?.amount || '0') * 100,
        max: parseFloat(product.priceRange?.maxVariantPrice?.amount || '0') * 100
      },
      totalInventory: product.totalInventory || 0
    };
  }
}
