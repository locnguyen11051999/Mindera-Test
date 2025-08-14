export const SORT_KEY_MAP = {
  'title': 'TITLE',
  'created_at': 'CREATED_AT',
  'updated_at': 'UPDATED_AT',
  'vendor': 'VENDOR',
  'price': 'PRICE'
} as const;

export const DEFAULT_SORT_KEY = 'CREATED_AT';
export const DEFAULT_SORT_ORDER = 'desc';
export const DEFAULT_LIMIT = 20;
export const MAX_LIMIT = 250;
