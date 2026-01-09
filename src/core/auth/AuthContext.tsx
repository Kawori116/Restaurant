/**
 * Authentication Context Provider
 *
 * Manages authentication state across the application.
 * Uses localStorage for persistence across page refreshes.
 *
 * @security OWASP A07:2021 - Identification and Authentication Failures
 * @see docs/SECURITY.md#authentication
 */

import { createContext, useCallback, useEffect, useMemo, useState } from "react";
import type { AuthContextValue, UserProfile } from "./types";

// Storage keys
const STORAGE_KEYS = {
  ACCESS_TOKEN: "access_token",
  REFRESH_TOKEN: "refresh_token",
  USER: "user",
} as const;

// Create context with undefined default
export const AuthContext = createContext<AuthContextValue | undefined>(undefined);

interface AuthProviderProps {
  children: React.ReactNode;
}

/**
 * Authentication Provider Component
 *
 * Wrap your app with this provider to enable authentication.
 *
 * @example
 * ```tsx
 * <AuthProvider>
 *   <App />
 * </AuthProvider>
 * ```
 */
export function AuthProvider({ children }: AuthProviderProps) {
  const [isInitialized, setIsInitialized] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [user, setUser] = useState<UserProfile | null>(null);

  // Initialize auth state from localStorage on mount
  useEffect(() => {
    const initializeAuth = () => {
      try {
        const token = localStorage.getItem(STORAGE_KEYS.ACCESS_TOKEN);
        const userJson = localStorage.getItem(STORAGE_KEYS.USER);

        if (token && userJson) {
          const storedUser = JSON.parse(userJson) as UserProfile;
          setUser(storedUser);
        }
      } catch (error) {
        console.error("[AuthProvider] Failed to initialize auth:", error);
        // Clear potentially corrupted data
        localStorage.removeItem(STORAGE_KEYS.ACCESS_TOKEN);
        localStorage.removeItem(STORAGE_KEYS.USER);
      } finally {
        setIsInitialized(true);
      }
    };

    initializeAuth();
  }, []);

  /**
   * Log in with username and password.
   *
   * CUSTOMIZE: Replace this with your actual auth API call.
   */
  // password param used when implementing real auth API
  const login = useCallback(async (username: string, _password: string) => {
    setIsLoading(true);

    try {
      // TODO: Replace with your auth API endpoint
      // Example:
      // const response = await fetch("/api/auth/login", {
      //   method: "POST",
      //   headers: { "Content-Type": "application/json" },
      //   body: JSON.stringify({ username, password }),
      // });
      // const { accessToken, user } = await response.json();

      // Placeholder implementation - replace with actual auth
      // eslint-disable-next-line no-console
      console.log("[AuthProvider] Login attempt:", { username });

      // Simulate API response
      const mockUser: UserProfile = {
        id: "user-1",
        username,
        email: `${username}@example.com`,
        permissions: ["dashboard:view", "users:read"],
        roles: ["user"],
      };
      const mockToken = "mock-jwt-token";

      // Store in localStorage BEFORE updating React state
      // This prevents race conditions with ProtectedRoute
      localStorage.setItem(STORAGE_KEYS.ACCESS_TOKEN, mockToken);
      localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(mockUser));

      // Update React state
      setUser(mockUser);
    } catch (error) {
      console.error("[AuthProvider] Login failed:", error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  }, []);

  /**
   * Log out and clear session.
   */
  const logout = useCallback(async () => {
    setIsLoading(true);

    try {
      // TODO: Call logout API if needed
      // await fetch("/api/auth/logout", { method: "POST" });

      // Clear localStorage
      localStorage.removeItem(STORAGE_KEYS.ACCESS_TOKEN);
      localStorage.removeItem(STORAGE_KEYS.REFRESH_TOKEN);
      localStorage.removeItem(STORAGE_KEYS.USER);

      // Clear React state
      setUser(null);
    } catch (error) {
      console.error("[AuthProvider] Logout failed:", error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  }, []);

  /**
   * Check if user has a specific permission.
   */
  const hasPermission = useCallback(
    (permission: string): boolean => {
      if (!user) return false;
      return user.permissions.includes(permission);
    },
    [user]
  );

  /**
   * Check if user has any of the specified roles.
   */
  const hasRole = useCallback(
    (roles: string | string[]): boolean => {
      if (!user || !user.roles) return false;
      const roleArray = Array.isArray(roles) ? roles : [roles];
      return roleArray.some((role) => user.roles?.includes(role));
    },
    [user]
  );

  // Memoize context value to prevent unnecessary re-renders
  const contextValue = useMemo<AuthContextValue>(
    () => ({
      isInitialized,
      isAuthenticated: !!user,
      user,
      isLoading,
      login,
      logout,
      hasPermission,
      hasRole,
    }),
    [isInitialized, user, isLoading, login, logout, hasPermission, hasRole]
  );

  return <AuthContext.Provider value={contextValue}>{children}</AuthContext.Provider>;
}
