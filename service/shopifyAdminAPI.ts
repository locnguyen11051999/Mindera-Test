const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

interface RequestOptions extends RequestInit {
  headers?: Record<string, string>;
}

interface ProductParams {
  sortBy?: 'title' | 'price' | 'created_at' | 'updated_at' | 'vendor';
  sortOrder?: 'asc' | 'desc';
  limit?: number;
  after?: string | null;
}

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

interface ProductsResponse {
  success: boolean;
  data: Product[];
  pageInfo: {
    hasNextPage: boolean;
    hasPreviousPage: boolean;
    startCursor: string | null;
    endCursor: string | null;
  };
}

interface HealthResponse {
  status: string;
  timestamp: string;
  uptime: number;
}

interface GetProductsResult {
  products: Product[];
  pageInfo: {
    hasNextPage: boolean;
    hasPreviousPage: boolean;
    startCursor: string | null;
    endCursor: string | null;
  };
  success: boolean;
  error?: string;
}

interface HealthCheckResult {
  healthy: boolean;
  data?: HealthResponse;
  success: boolean;
  error?: string;
}

class ShopifyAPI {
  private baseURL: string;

  constructor() {
    this.baseURL = API_BASE_URL;
  }

  private async makeRequest<T = any>(endpoint: string, options: RequestOptions = {}): Promise<T> {
    const url = `${this.baseURL}${endpoint}`;
    
    try {
      const response = await fetch(url, {
        headers: {
          'Content-Type': 'application/json',
          ...options.headers,
        },
        ...options,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || `HTTP error! status: ${response.status}`);
      }

      return data;
    } catch (error) {
      console.error('API Request failed:', {
        endpoint,
        error: error instanceof Error ? error.message : 'Unknown error',
        url
      });
      throw error;
    }
  }

  async getProducts(params: ProductParams = {}): Promise<ProductsResponse> {
    const searchParams = new URLSearchParams();
    
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== '') {
        searchParams.append(key, value.toString());
      }
    });

    const endpoint = `/api/products${searchParams.toString() ? `?${searchParams.toString()}` : ''}`;
    return this.makeRequest<ProductsResponse>(endpoint);
  }

  async healthCheck(): Promise<HealthResponse> {
    return this.makeRequest<HealthResponse>('/health');
  }
}

const shopifyAPI = new ShopifyAPI();

export async function getProducts(options: ProductParams = {}): Promise<GetProductsResult> {
  const {
    sortBy = 'created_at',
    sortOrder = 'desc',
    limit = 20,
    after = null
  } = options;

  try {
    const response = await shopifyAPI.getProducts({
      sortBy,
      sortOrder,
      limit,
      after
    });

    return {
      products: response.data || [],
      pageInfo: response.pageInfo || {
        hasNextPage: false,
        hasPreviousPage: false,
        startCursor: null,
        endCursor: null
      },
      success: true
    };
  } catch (error) {
    console.error('Failed to fetch products:', error);
    return {
      products: [],
      pageInfo: {
        hasNextPage: false,
        hasPreviousPage: false,
        startCursor: null,
        endCursor: null
      },
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error'
    };
  }
}

export async function checkAPIHealth(): Promise<HealthCheckResult> {
  try {
    const response = await shopifyAPI.healthCheck();
    return {
      healthy: response.status === 'OK',
      data: response,
      success: true
    };
  } catch (error) {
    console.error('API health check failed:', error);
    return {
      healthy: false,
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error'
    };
  }
}

export default shopifyAPI;
