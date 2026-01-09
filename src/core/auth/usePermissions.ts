/**
 * Permissions Hook
 *
 * Provides permission checking utilities for components.
 *
 * @example
 * ```tsx
 * function AdminPanel() {
 *   const { canAccess, checkPermission } = usePermissions();
 *
 *   // Check single permission
 *   const canEditUsers = checkPermission("users:write");
 *
 *   // Check multiple permissions
 *   const canManageSystem = canAccess({
 *     permissions: ["system:read", "system:write"],
 *     requireAll: true,
 *   });
 *
 *   return (
 *     <div>
 *       {canEditUsers && <EditUserButton />}
 *       {canManageSystem && <SystemSettings />}
 *     </div>
 *   );
 * }
 * ```
 */

import { useCallback, useMemo } from "react";
import { useAuth } from "./useAuth";

interface CanAccessOptions {
  /** Permission(s) required */
  permissions?: string | string[];
  /** Role(s) required */
  roles?: string | string[];
  /** If true, requires ALL permissions/roles; if false, requires ANY */
  requireAll?: boolean;
}

interface UsePermissionsReturn {
  /** Check if user has a specific permission */
  checkPermission: (permission: string) => boolean;
  /** Check if user has a specific role */
  checkRole: (role: string) => boolean;
  /** Check complex permission/role requirements */
  canAccess: (options: CanAccessOptions) => boolean;
  /** Current user's permissions */
  permissions: string[];
  /** Current user's roles */
  roles: string[];
}

/**
 * Hook for permission-based access control.
 */
export function usePermissions(): UsePermissionsReturn {
  const { user, hasPermission, hasRole } = useAuth();

  const permissions = useMemo(() => user?.permissions ?? [], [user]);
  const roles = useMemo(() => user?.roles ?? [], [user]);

  /**
   * Check if user has a specific permission.
   */
  const checkPermission = useCallback(
    (permission: string): boolean => hasPermission(permission),
    [hasPermission]
  );

  /**
   * Check if user has a specific role.
   */
  const checkRole = useCallback((role: string): boolean => hasRole(role), [hasRole]);

  /**
   * Check complex permission/role requirements.
   */
  const canAccess = useCallback(
    (options: CanAccessOptions): boolean => {
      const { permissions: reqPermissions, roles: reqRoles, requireAll = false } = options;

      // Convert to arrays
      const normalizeToArray = <T>(value: T | T[] | undefined): T[] => {
        if (!value) return [];
        return Array.isArray(value) ? value : [value];
      };
      const permArray = normalizeToArray(reqPermissions);
      const roleArray = normalizeToArray(reqRoles);

      // No requirements = allowed
      if (permArray.length === 0 && roleArray.length === 0) {
        return true;
      }

      // Check permissions
      const permissionResults = permArray.map((p) => hasPermission(p));
      const roleResults = roleArray.map((r) => hasRole(r));

      const allResults = [...permissionResults, ...roleResults];

      if (requireAll) {
        // All requirements must be met
        return allResults.every((result) => result);
      }

      // Any requirement must be met
      return allResults.some((result) => result);
    },
    [hasPermission, hasRole]
  );

  return {
    checkPermission,
    checkRole,
    canAccess,
    permissions,
    roles,
  };
}
