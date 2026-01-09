/**
 * Authentication Hook
 *
 * Provides access to authentication state and actions.
 *
 * @example
 * ```tsx
 * function ProfileButton() {
 *   const { user, logout, isAuthenticated } = useAuth();
 *
 *   if (!isAuthenticated) {
 *     return <LoginButton />;
 *   }
 *
 *   return (
 *     <button onClick={logout}>
 *       Logout ({user.username})
 *     </button>
 *   );
 * }
 * ```
 */

import { useContext } from "react";
import { AuthContext } from "./AuthContext";
import type { AuthContextValue } from "./types";

/**
 * Hook to access authentication state and actions.
 *
 * @throws Error if used outside AuthProvider
 */
export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);

  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }

  return context;
}
