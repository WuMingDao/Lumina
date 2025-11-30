/**
 * Pagination input
 */
export interface PaginationInput {
  page?: number;
  limit?: number;
  cursor?: string;
}

/**
 * Paginated response
 */
export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  limit: number;
  hasNext: boolean;
  hasPrev: boolean;
}

/**
 * API response wrapper
 */
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: {
    code: string;
    message: string;
    details?: unknown;
  };
  timestamp: string;
}

/**
 * Sort order
 */
export enum SortOrder {
  ASC = "asc",
  DESC = "desc",
}

/**
 * Common sort options
 */
export interface SortInput {
  field: string;
  order: SortOrder;
}
