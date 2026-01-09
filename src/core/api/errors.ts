/**
 * API Error Formatting Utilities
 *
 * @security OWASP A05:2021 - Security Misconfiguration
 * @see docs/SECURITY.md#error-handling
 *
 * These utilities ensure error messages are user-friendly
 * and do not expose internal implementation details.
 */

import axios from "axios";

/**
 * Formats API errors into user-friendly messages.
 * SECURITY: Never expose stack traces or internal details.
 *
 * @param error - The caught error (unknown type)
 * @param action - Description of the action being performed (e.g., "save user")
 * @returns User-friendly error message
 *
 * @example
 * ```typescript
 * try {
 *   await usersService.create(data);
 * } catch (error) {
 *   toast.error(formatApiError(error, "create user"));
 * }
 * ```
 */
export function formatApiError(error: unknown, action: string): string {
  // Handle Axios errors with status codes
  if (axios.isAxiosError(error)) {
    const status = error.response?.status;
    const serverMessage = error.response?.data?.message;

    switch (status) {
      case 400:
        return serverMessage || "Invalid request parameters";
      case 401:
        return "Session expired. Please log in again.";
      case 403:
        return "You don't have permission to perform this action";
      case 404:
        return "The requested resource was not found";
      case 409:
        return serverMessage || "A conflict occurred (duplicate entry)";
      case 422:
        return serverMessage || "Validation failed";
      case 429:
        return "Too many requests. Please wait and try again.";
      case 500:
      case 502:
      case 503:
        return "Server error. Please try again later.";
      default:
        // Don't expose raw error messages from unknown status codes
        return `Failed to ${action}. Please try again.`;
    }
  }

  // Handle standard Error objects
  if (error instanceof Error) {
    // Check for network errors
    if (error.message === "Network Error") {
      return "Network connection failed. Please check your internet.";
    }
    // Generic error - don't expose raw message
    return `Failed to ${action}. Please try again.`;
  }

  // Unknown error type
  return `Failed to ${action}. Please try again.`;
}

/**
 * Determines if an error is retryable.
 *
 * @param error - The caught error
 * @returns true if the request should be retried
 */
export function isRetryableError(error: unknown): boolean {
  if (axios.isAxiosError(error)) {
    const status = error.response?.status;

    // Retry on server errors and rate limiting
    if (status && status >= 500) return true;
    if (status === 429) return true;

    // Retry on network errors
    if (!error.response && error.code === "ECONNABORTED") return true;
    if (error.message === "Network Error") return true;
  }

  return false;
}

/**
 * Retry a function with exponential backoff.
 *
 * @param fn - Async function to retry
 * @param maxRetries - Maximum number of retry attempts (default: 3)
 * @param baseDelay - Base delay in ms (default: 1000)
 * @returns Result of the function
 *
 * @example
 * ```typescript
 * const result = await retryWithBackoff(
 *   () => apiClient.get("/users"),
 *   3,
 *   1000
 * );
 * ```
 */
export async function retryWithBackoff<T>(
  fn: () => Promise<T>,
  maxRetries = 3,
  baseDelay = 1000
): Promise<T> {
  let lastError: unknown;

  for (let attempt = 0; attempt < maxRetries; attempt += 1) {
    try {
      // eslint-disable-next-line no-await-in-loop
      return await fn();
    } catch (error) {
      lastError = error;

      // Don't retry if it's the last attempt
      if (attempt === maxRetries - 1) break;

      // Don't retry client errors (4xx) except 429
      if (axios.isAxiosError(error) && error.response) {
        const { status } = error.response;
        if (status >= 400 && status < 500 && status !== 429) {
          throw error;
        }
      }

      // Exponential backoff: 1s, 2s, 4s, ...
      const delay = baseDelay * 2 ** attempt;
      // eslint-disable-next-line no-await-in-loop
      await new Promise((resolve) => {
        setTimeout(resolve, delay);
      });
    }
  }

  throw lastError;
}
