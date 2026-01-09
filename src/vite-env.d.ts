/// <reference types="vite/client" />

/**
 * App version injected from package.json at build time.
 * @see vite.config.ts define section
 * @example const version = __APP_VERSION__; // "v1.0.0"
 */
// eslint-disable-next-line @typescript-eslint/naming-convention, no-underscore-dangle
declare const __APP_VERSION__: string;
