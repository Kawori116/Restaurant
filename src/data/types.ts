/**
 * Mock Data Types
 *
 * Type definitions for the mock data system.
 */

/**
 * Generic mock data item with common fields
 */
export interface MockItem {
  id: string;
  name: string;
}

/**
 * Paginated mock response structure
 */
export interface MockPaginatedResponse<T> {
  items: T[];
  total: number;
  page?: number;
  pageSize?: number;
}

/**
 * Configuration for mock data behavior
 */
export interface MockDataConfig {
  /** Simulated delay in milliseconds (default: 0) */
  delay?: number;
  /** Whether to simulate random errors (default: false) */
  simulateErrors?: boolean;
  /** Error rate when simulateErrors is true (0-1, default: 0.1) */
  errorRate?: number;
}
