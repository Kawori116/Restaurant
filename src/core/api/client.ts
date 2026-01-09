/**
 * API Client with Security Interceptors
 *
 * Features:
 * - Bearer token injection (JWT auth)
 * - User context headers (X-User-ID, X-Username) for audit trails
 * - Content-Type enforcement
 * - 401/403 automatic logout
 *
 * @security OWASP A01:2021 - Broken Access Control (token validation)
 * @security OWASP A09:2021 - Security Logging Failures (user headers for audit)
 * @see docs/SECURITY.md for detailed security patterns
 */

import axios, { AxiosInstance, AxiosRequestConfig, AxiosError } from "axios";
import type { APIClientConfig } from "./types";

// Default timeout in milliseconds (20 seconds)
const DEFAULT_TIMEOUT = 20000;

/**
 * Storage keys for authentication tokens and user data.
 * Customize these to match your auth provider.
 */
const STORAGE_KEYS = {
  ACCESS_TOKEN: "access_token",
  USER: "user",
} as const;

/**
 * Retrieves the current access token from localStorage.
 * Replace this with your auth provider's token retrieval method.
 */
function getAccessToken(): string | null {
  return localStorage.getItem(STORAGE_KEYS.ACCESS_TOKEN);
}

/**
 * Retrieves user info from localStorage for audit headers.
 */
function getUserInfo(): { id?: string; username?: string } | null {
  try {
    const userJson = localStorage.getItem(STORAGE_KEYS.USER);
    if (userJson) {
      return JSON.parse(userJson) as { id?: string; username?: string };
    }
  } catch {
    console.warn("[APIClient] Failed to parse user from localStorage");
  }
  return null;
}

/**
 * Clears authentication tokens and redirects to login.
 * Replace this with your auth provider's logout method.
 */
function handleAuthFailure(): void {
  localStorage.removeItem(STORAGE_KEYS.ACCESS_TOKEN);
  localStorage.removeItem(STORAGE_KEYS.USER);

  // Redirect to login if not already there
  if (window.location.pathname !== "/login") {
    window.location.href = "/login";
  }
}

/**
 * Secure API Client with authentication and audit trail support.
 *
 * @example
 * ```typescript
 * // Create client for your API
 * export const apiClient = new APIClient({
 *   baseURL: "/api",
 *   enableBearerAuth: true,
 * });
 *
 * // Use in service layer
 * const users = await apiClient.get<User[]>("/users");
 * ```
 */
export class APIClient {
  private axiosInstance: AxiosInstance;

  constructor(config: APIClientConfig = {}) {
    this.axiosInstance = axios.create({
      baseURL: config.baseURL || "",
      timeout: config.timeout || DEFAULT_TIMEOUT,
      headers: {},
    });

    // Always set Content-Type
    this.setupContentTypeInterceptor();

    // Auth interceptors are enabled by default
    if (config.enableBearerAuth !== false) {
      this.setupBearerTokenInterceptor();
      this.setupUserHeaderInterceptor();
    }

    // Error logging
    this.setupErrorHandling();
  }

  /**
   * Sets Content-Type to application/json if not specified.
   */
  private setupContentTypeInterceptor(): void {
    this.axiosInstance.interceptors.request.use(
      (requestConfig) => {
        const currentContentType = requestConfig.headers.get("Content-Type");
        if (!currentContentType) {
          requestConfig.headers.set("Content-Type", "application/json");
        }
        return requestConfig;
      },
      (error) => Promise.reject(error)
    );
  }

  /**
   * Injects Bearer token and handles auth failures.
   *
   * @security OWASP A01:2021 - Token is required for all non-auth endpoints
   */
  private setupBearerTokenInterceptor(): void {
    // Request: Add Bearer token
    this.axiosInstance.interceptors.request.use(
      (requestConfig) => {
        // Skip auth endpoints (customize as needed)
        const isAuthEndpoint = requestConfig.url?.includes("/token");
        if (isAuthEndpoint) {
          return requestConfig;
        }

        const token = getAccessToken();

        if (!token) {
          handleAuthFailure();
          return Promise.reject(new Error("No authentication token available"));
        }

        // eslint-disable-next-line no-param-reassign
        requestConfig.headers.Authorization = `Bearer ${token}`;

        return requestConfig;
      },
      (error) => Promise.reject(error)
    );

    // Response: Handle 401/403
    this.axiosInstance.interceptors.response.use(
      (response) => response,
      async (error: AxiosError) => {
        const status = error.response?.status;

        if (status === 401 || status === 403) {
          handleAuthFailure();
        }

        const message =
          (error.response?.data as { message?: string })?.message ||
          error.message ||
          "Request failed";
        return Promise.reject(new Error(message));
      }
    );
  }

  /**
   * Adds user context headers for audit trails.
   *
   * @security OWASP A09:2021 - User identification for logging
   */
  private setupUserHeaderInterceptor(): void {
    this.axiosInstance.interceptors.request.use(
      (requestConfig) => {
        // Skip auth endpoints
        const isAuthEndpoint =
          requestConfig.method?.toUpperCase() === "POST" && requestConfig.url?.includes("/token");

        if (isAuthEndpoint) {
          return requestConfig;
        }

        const user = getUserInfo();
        if (user?.id && user?.username) {
          // eslint-disable-next-line no-param-reassign
          requestConfig.headers["X-User-ID"] = user.id;
          // eslint-disable-next-line no-param-reassign
          requestConfig.headers["X-Username"] = user.username;
        }

        return requestConfig;
      },
      (error) => Promise.reject(error)
    );
  }

  /**
   * Logs errors for debugging (never expose to users).
   */
  private setupErrorHandling(): void {
    this.axiosInstance.interceptors.response.use(
      (response) => response,
      (error: AxiosError) => {
        // Log for debugging - in production, send to error tracking service
        console.error("API Request failed:", {
          message: error.message,
          status: error.response?.status,
          url: error.config?.url,
        });

        return Promise.reject(error);
      }
    );
  }

  /**
   * GET request
   */
  async get<T = unknown>(url: string, config?: AxiosRequestConfig): Promise<T> {
    const response = await this.axiosInstance.get<T>(url, config);
    return response.data;
  }

  /**
   * POST request
   */
  async post<T = unknown>(url: string, data?: unknown, config?: AxiosRequestConfig): Promise<T> {
    const response = await this.axiosInstance.post<T>(url, data, config);
    return response.data;
  }

  /**
   * PUT request
   */
  async put<T = unknown>(url: string, data?: unknown, config?: AxiosRequestConfig): Promise<T> {
    const response = await this.axiosInstance.put<T>(url, data, config);
    return response.data;
  }

  /**
   * DELETE request
   */
  async delete<T = unknown>(url: string, config?: AxiosRequestConfig): Promise<T> {
    const response = await this.axiosInstance.delete<T>(url, config);
    return response.data;
  }
}

/**
 * Default API client instance.
 * Configure baseURL via VITE_API_URL environment variable.
 */
export const apiClient = new APIClient({
  baseURL: "/api",
  enableBearerAuth: true,
  timeout: 20000,
});
