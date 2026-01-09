/**
 * API Client Types
 *
 * @see docs/SECURITY.md for security patterns
 */

/**
 * Configuration for APIClient instances
 */
export interface APIClientConfig {
  /** Base URL for all requests (e.g., "/api") */
  baseURL?: string;
  /** Request timeout in milliseconds (default: 30000) */
  timeout?: number;
  /** Enable Bearer token authentication (default: true) */
  enableBearerAuth?: boolean;
}

/**
 * Standard API response wrapper
 */
export interface ApiResponse<T> {
  data: T;
  message?: string;
  status: number;
}

/**
 * Paginated response from list endpoints
 */
export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

/**
 * Standard error response from API
 */
export interface ApiError {
  message: string;
  code?: string;
  details?: Record<string, unknown>;
}
