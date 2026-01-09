/// <reference types="vite/client" />

import react from "@vitejs/plugin-react";
import { defineConfig, loadEnv, Plugin } from "vite";
import path from "path";
import pkg from "./package.json";

/**
 * Security headers configuration
 * @security OWASP A05:2021 - Security Misconfiguration
 */
const securityHeaders = {
  // CSP: Prevents XSS attacks by controlling resource loading
  // Note: Dev server uses 'unsafe-inline' for HMR compatibility
  "Content-Security-Policy":
    "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: https:; font-src 'self' data:; connect-src 'self' ws: wss: https:; object-src 'none'; frame-ancestors 'none'; base-uri 'self'; form-action 'self'",
  // Prevents MIME type sniffing
  "X-Content-Type-Options": "nosniff",
  // Prevents clickjacking
  "X-Frame-Options": "DENY",
  // Legacy XSS protection (deprecated but still useful for older browsers)
  "X-XSS-Protection": "1; mode=block",
  // Controls referrer information
  "Referrer-Policy": "strict-origin-when-cross-origin",
  // Restricts browser features
  "Permissions-Policy": "camera=(), microphone=(), geolocation=(), interest-cohort=()",
};

/**
 * Vite plugin to add security headers during development
 */
function securityHeadersPlugin(): Plugin {
  return {
    name: "security-headers",
    configureServer(server) {
      server.middlewares.use((_req, res, next) => {
        Object.entries(securityHeaders).forEach(([key, value]) => {
          res.setHeader(key, value);
        });
        next();
      });
    },
  };
}

/**
 * Resolves and validates a path to prevent path traversal attacks.
 *
 * @security CWE-22: Path Traversal
 * @see docs/SECURITY.md#path-traversal-prevention
 */
function resolveAndValidatePath(basePath: string, relativePath: string): string {
  const resolvedPath = path.normalize(path.resolve(basePath, relativePath));
  if (!resolvedPath.startsWith(basePath)) {
    throw new Error(
      `Path traversal detected: ${relativePath} resolves to ${resolvedPath} which is outside ${basePath}`
    );
  }
  return resolvedPath;
}

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  const fileEnv = loadEnv(mode, process.cwd(), "");

  // System env takes precedence over .env file
  const env = {
    ...fileEnv,
    ...process.env,
  };

  console.log(`[Vite] Mode: ${mode}`);
  console.log(
    `[Vite] API URL: ${env.VITE_API_URL || "using default"} ${process.env.VITE_API_URL ? "(from system env)" : "(from .env file)"}`
  );

  return {
    plugins: [react(), securityHeadersPlugin()],
    define: {
      // Injects version from package.json into app at build time
      // Usage in components: const version = __APP_VERSION__; // "v1.0.0"
      __APP_VERSION__: JSON.stringify(`v${pkg.version}`),
    },
    resolve: {
      alias: {
        "@": resolveAndValidatePath(__dirname, "./src"),
      },
    },
    server: {
      port: 5176,
      host: true,
      strictPort: true,
      proxy: {
        // Generic API proxy placeholder - replace with your backend URL
        "/api": {
          target: env.VITE_API_URL || "http://localhost:3000",
          changeOrigin: true,
          rewrite: (path) => path.replace(/^\/api/, ""),
          configure: (proxy, options) => {
            proxy.on("proxyReq", (proxyReq, req) => {
              if (req.headers.authorization) {
                proxyReq.setHeader("Authorization", req.headers.authorization);
              }
            });
            console.log(`[Vite] Proxying /api to ${options.target}`);
          },
        },
      },
    },
    build: {
      outDir: "build",
      sourcemap: false,
      rollupOptions: {
        output: {
          manualChunks(id) {
            if (id.includes("node_modules")) {
              // Date utilities
              if (id.includes("date-fns") || id.includes("react-day-picker")) {
                return "vendor-date";
              }
              // Charts (if used)
              if (id.includes("echarts")) {
                return "vendor-charts";
              }
              // Animation library
              if (id.includes("framer-motion")) {
                return "vendor-motion";
              }
              // TanStack Table
              if (id.includes("@tanstack")) {
                return "vendor-table";
              }
              // Radix UI primitives (shadcn)
              if (id.includes("@radix-ui")) {
                return "vendor-radix";
              }
              // React core
              if (
                id.includes("react-dom") ||
                id.includes("react-router") ||
                id.includes("scheduler")
              ) {
                return "vendor-react";
              }
            }
          },
        },
      },
    },
  };
});
