/**
 * Mock Data System
 *
 * Environment-based API mocking using local JSON files.
 * Enable by setting VITE_USE_MOCK_DATA=true in .env
 *
 * @example
 * ```typescript
 * import { getMockData } from "@/data";
 *
 * export const userService = {
 *   list: async () => {
 *     return getMockData("users", () => apiClient.get<UserList>("/users"));
 *   },
 * };
 * ```
 */

export * from "./types";

const IS_MOCK_ENABLED = import.meta.env.VITE_USE_MOCK_DATA === "true";

/**
 * Conditionally returns mock data or fetches from API.
 *
 * When VITE_USE_MOCK_DATA=true, loads data from src/data/mocks/{mockPath}.json
 * Otherwise, executes the fallbackFetch function.
 *
 * @param mockPath - Path to the mock JSON file (without extension)
 * @param fallbackFetch - Function to call when mocks are disabled
 * @returns Promise resolving to the data (mock or real)
 *
 * @example
 * ```typescript
 * // Will load from src/data/mocks/users.json when mocks enabled
 * const users = await getMockData("users", () => apiClient.get("/users"));
 * ```
 */
export async function getMockData<T>(
  mockPath: string,
  fallbackFetch: () => Promise<T>
): Promise<T> {
  if (!IS_MOCK_ENABLED) {
    return fallbackFetch();
  }

  try {
    // Dynamic import of JSON mock file
    const mockModule = await import(`./mocks/${mockPath}.json`);
    return mockModule.default as T;
  } catch (error) {
    console.warn(`[MockData] Failed to load mock: ${mockPath}`, error);
    // Fall back to real API if mock file doesn't exist
    return fallbackFetch();
  }
}

/**
 * Checks if mock data mode is enabled.
 *
 * @returns true if VITE_USE_MOCK_DATA is set to "true"
 */
export function isMockEnabled(): boolean {
  return IS_MOCK_ENABLED;
}
