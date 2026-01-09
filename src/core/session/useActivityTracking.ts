/**
 * Activity Tracking Hook
 *
 * Tracks user activity for session management.
 * Uses throttled event listeners for performance.
 *
 * @example
 * ```tsx
 * function SessionManager() {
 *   const { logout } = useAuth();
 *   const [lastActivity, setLastActivity] = useState(Date.now());
 *
 *   // Update last activity on user interaction
 *   useActivityTracking(() => {
 *     setLastActivity(Date.now());
 *   });
 *
 *   // Check for session timeout
 *   useEffect(() => {
 *     const interval = setInterval(() => {
 *       const idleTime = Date.now() - lastActivity;
 *       if (idleTime > SESSION_TIMEOUT) {
 *         logout();
 *       }
 *     }, 60000);
 *
 *     return () => clearInterval(interval);
 *   }, [lastActivity, logout]);
 * }
 * ```
 */

import { useCallback, useEffect, useRef } from "react";

/** Events to track for user activity */
const ACTIVITY_EVENTS = ["mousemove", "keydown", "scroll", "click", "touchstart", "wheel"] as const;

/** Throttle interval in milliseconds */
const DEFAULT_THROTTLE_MS = 250;

interface UseActivityTrackingOptions {
  /** Throttle interval in milliseconds (default: 250) */
  throttleMs?: number;
  /** Events to listen for (default: mousemove, keydown, scroll, click, touchstart, wheel) */
  events?: readonly string[];
  /** Whether to track activity (default: true) */
  enabled?: boolean;
}

/**
 * Hook to track user activity with throttled callbacks.
 *
 * @param onActivity - Callback when user activity is detected
 * @param options - Configuration options
 */
export function useActivityTracking(
  onActivity: () => void,
  options: UseActivityTrackingOptions = {}
): void {
  const { throttleMs = DEFAULT_THROTTLE_MS, events = ACTIVITY_EVENTS, enabled = true } = options;

  // Store last activity timestamp for throttling
  const lastActivityRef = useRef<number>(0);

  // Memoize the callback to prevent effect re-runs
  const onActivityRef = useRef(onActivity);
  onActivityRef.current = onActivity;

  // Throttled event handler
  const handleActivity = useCallback(() => {
    const now = Date.now();
    if (now - lastActivityRef.current > throttleMs) {
      lastActivityRef.current = now;
      onActivityRef.current();
    }
  }, [throttleMs]);

  useEffect(() => {
    if (!enabled) return undefined;

    // Add event listeners with passive option for performance
    const eventOptions: AddEventListenerOptions = { passive: true };

    events.forEach((event) => {
      window.addEventListener(event, handleActivity, eventOptions);
    });

    return () => {
      events.forEach((event) => {
        window.removeEventListener(event, handleActivity);
      });
    };
  }, [enabled, events, handleActivity]);
}

/**
 * Hook to get the last activity timestamp.
 * Useful for displaying "idle for X minutes" or auto-logout.
 *
 * @param options - Configuration options
 * @returns Object with lastActivity timestamp and resetActivity function
 */
export function useLastActivity(options: UseActivityTrackingOptions = {}) {
  const lastActivityRef = useRef<number>(Date.now());

  useActivityTracking(() => {
    lastActivityRef.current = Date.now();
  }, options);

  const resetActivity = useCallback(() => {
    lastActivityRef.current = Date.now();
  }, []);

  return {
    getLastActivity: () => lastActivityRef.current,
    getIdleTime: () => Date.now() - lastActivityRef.current,
    resetActivity,
  };
}
