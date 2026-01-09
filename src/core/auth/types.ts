/**
 * Authentication Types
 *
 * These interfaces define the shape of authentication state
 * and user profiles. Customize based on your JWT claims.
 */

/**
 * User profile extracted from JWT or API response.
 * Customize this based on your auth provider's claims.
 */
export interface UserProfile {
  /** Unique user identifier */
  id: string;
  /** Display username */
  username: string;
  /** User's email (optional) */
  email?: string;
  /** User's full name (optional) */
  name?: string;
  /** List of permission strings (e.g., ["users:read", "users:write"]) */
  permissions: string[];
  /** List of role identifiers */
  roles?: string[];
}

/**
 * Authentication state managed by AuthContext.
 */
export interface AuthState {
  /** Whether authentication state has been initialized */
  isInitialized: boolean;
  /** Whether user is currently authenticated */
  isAuthenticated: boolean;
  /** Current user profile, null if not authenticated */
  user: UserProfile | null;
  /** Whether auth operations are in progress */
  isLoading: boolean;
}

/**
 * Auth context value with state and actions.
 */
export interface AuthContextValue extends AuthState {
  /** Log in with credentials */
  login: (username: string, password: string) => Promise<void>;
  /** Log out and clear session */
  logout: () => Promise<void>;
  /** Check if user has a specific permission */
  hasPermission: (permission: string) => boolean;
  /** Check if user has any of the specified roles */
  hasRole: (roles: string | string[]) => boolean;
}

/**
 * Props for ProtectedRoute component.
 */
export interface ProtectedRouteProps {
  /** Child components to render if authorized */
  children: React.ReactNode;
  /** Required permission to access this route */
  requiredPermission?: string;
  /** Required role(s) to access this route */
  requiredRoles?: string[];
  /** Fallback component when unauthorized */
  fallback?: React.ReactNode;
  /** Redirect path when not authenticated (default: "/login") */
  loginPath?: string;
  /** Redirect path when unauthorized (default: "/") */
  unauthorizedPath?: string;
}
