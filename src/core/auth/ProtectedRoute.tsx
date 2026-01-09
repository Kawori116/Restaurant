/**
 * Protected Route Component
 *
 * Route protection with permission-based access control.
 *
 * Security layers:
 * 1. Authentication check (isAuthenticated)
 * 2. Permission check (hasPermission)
 * 3. localStorage fallback (race condition prevention)
 *
 * CRITICAL: The localStorage fallback prevents unauthorized
 * redirects during React state async updates.
 *
 * @security OWASP A01:2021 - Broken Access Control
 * @see docs/SECURITY.md#protected-routes
 *
 * @example
 * ```tsx
 * // Basic authentication check
 * <Route
 *   path="/dashboard"
 *   element={
 *     <ProtectedRoute>
 *       <Dashboard />
 *     </ProtectedRoute>
 *   }
 * />
 *
 * // With permission requirement
 * <Route
 *   path="/admin"
 *   element={
 *     <ProtectedRoute requiredPermission="admin:access">
 *       <AdminPanel />
 *     </ProtectedRoute>
 *   }
 * />
 * ```
 */

import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "./useAuth";
import type { ProtectedRouteProps } from "./types";

// Storage key for user data
const USER_STORAGE_KEY = "user";

/**
 * ProtectedRoute component for route-level access control.
 */
export function ProtectedRoute({
  children,
  requiredPermission,
  requiredRoles,
  fallback,
  loginPath = "/login",
  unauthorizedPath = "/",
}: ProtectedRouteProps) {
  const location = useLocation();
  const { isAuthenticated, isInitialized, hasPermission, hasRole, user } = useAuth();

  // Wait for auth initialization before making decisions
  if (!isInitialized) {
    return fallback ?? <div>Loading...</div>;
  }

  // Check authentication
  if (!isAuthenticated) {
    // Race condition prevention: Check localStorage directly
    // React state updates are async; localStorage is synchronous
    const storedUser = localStorage.getItem(USER_STORAGE_KEY);
    if (!storedUser) {
      // Definitely not authenticated - redirect to login
      return <Navigate to={loginPath} state={{ from: location }} replace />;
    }
    // User exists in localStorage but React state not yet updated
    // This can happen after login before React re-renders
    // Return loading state instead of redirecting
    return fallback ?? <div>Loading...</div>;
  }

  // Check permission requirement
  if (requiredPermission && !hasPermission(requiredPermission)) {
    console.warn(`[ProtectedRoute] User ${user?.username} lacks permission: ${requiredPermission}`);
    return <Navigate to={unauthorizedPath} replace />;
  }

  // Check role requirement
  if (requiredRoles && requiredRoles.length > 0) {
    const hasRequiredRole = requiredRoles.some((role) => hasRole(role));
    if (!hasRequiredRole) {
      console.warn(
        `[ProtectedRoute] User ${user?.username} lacks required roles: ${requiredRoles.join(", ")}`
      );
      return <Navigate to={unauthorizedPath} replace />;
    }
  }

  // All checks passed - render children
  // eslint-disable-next-line react/jsx-no-useless-fragment
  return <>{children}</>;
}
