/**
 * UI/UX Validation Hooks for Claude Agent SDK
 *
 * Provides automated feedback on:
 * - Accessibility compliance (WCAG 2.1)
 * - Mobile responsiveness
 * - Security patterns
 * - shadcn component usage
 * - Layout/Outlet patterns for shared navigation
 *
 * Works with plugins:
 * - frontend-mobile-development
 * - frontend-mobile-security
 * - accessibility-compliance
 */

import type { HookCallback } from "@anthropic-ai/claude-agent-sdk";
import { extractToolInput } from "./utils";

// ============================================================
// CONFIGURATION
// ============================================================

/**
 * Component file pattern for features
 */
const COMPONENT_PATTERN = /src\/features\/[^/]+\/components\/.*\.tsx$/;

/**
 * Any component file pattern (including src/components/)
 */
const ANY_COMPONENT_PATTERN = /src\/(features\/[^/]+\/components|components)\/.*\.tsx$/;

/**
 * Page file pattern (for layout detection)
 */
const PAGE_PATTERN = /src\/features\/[^/]+\/pages\/.*\.tsx$/;

/**
 * Patterns indicating shared navigation/layout elements
 *
 * These suggest the component should use React Router's <Outlet> pattern
 * for nested routing instead of direct composition.
 */
const SHARED_LAYOUT_PATTERNS = {
  // Component/function names suggesting shared navigation
  componentNames: [
    /(?:function|const)\s+(Sidebar|SideNav|SideMenu|LeftNav|Navigation)/i,
    /(?:function|const)\s+(NavBar|NavigationBar|TopNav|HeaderNav)/i,
    /(?:function|const)\s+(Header|TopBar|AppBar|PageHeader)/i,
    /(?:function|const)\s+(MainLayout|AppLayout|DashboardLayout|AdminLayout)/i,
  ],
  // JSX elements/className patterns suggesting persistent layout
  layoutPatterns: [
    // Sidebar patterns: fixed width, flex sidebar structures
    /<(?:aside|div|nav)[^>]*className="[^"]*(?:w-64|w-sidebar|w-\[(?:240|256|280)px\])/,
    /<(?:aside|div|nav)[^>]*className="[^"]*(?:fixed|sticky)[^"]*(?:left|inset-y)/,
    // Header patterns: sticky/fixed top elements
    /<header[^>]*className="[^"]*(?:sticky|fixed)[^"]*top-0/,
    /<(?:header|div|nav)[^>]*className="[^"]*(?:h-16|h-14|h-header)/,
    // Layout structure: flex with sidebar + main content
    /className="[^"]*flex[^"]*"[^>]*>[^<]*<(?:aside|nav|div)[^>]*className="[^"]*(?:w-64|w-sidebar|shrink-0)/,
  ],
  // Keywords in className or content suggesting app-wide navigation
  keywords: [
    /sidebar/i,
    /side-nav/i,
    /sidenav/i,
    /side-menu/i,
    /app-shell/i,
    /dashboard-layout/i,
    /admin-layout/i,
  ],
};

// ============================================================
// POSTTOOLUSE HOOKS
// ============================================================

/**
 * Validate accessibility patterns after component creation
 *
 * Provides a checklist reminder for:
 * - Semantic HTML
 * - Keyboard navigation
 * - ARIA labels
 * - Mobile responsiveness
 * - Touch targets
 * - Color contrast
 */
export const validateAccessibility: HookCallback = async (
  input,
  _toolUseId,
  { signal: _signal }
) => {
  const extracted = extractToolInput(input, {
    eventName: "PostToolUse",
    allowedTools: ["Write", "Edit"],
    filePattern: ANY_COMPONENT_PATTERN,
  });

  if (!extracted) return {};

  const { filePath } = extracted;

  return {
    hookSpecificOutput: {
      hookEventName: "PostToolUse" as const,
      additionalContext: `Component created/modified: ${filePath}

📋 UI/UX Quality Checklist:

Accessibility:
□ Semantic HTML: Use <button>, <nav>, <main>, <section>, <article>
□ Keyboard nav: Add tabIndex, onKeyDown handlers for interactive elements
□ ARIA labels: Ensure aria-label/aria-labelledby for buttons/links with icons
□ Focus visible: Include focus-visible:ring-2 for keyboard focus states

Mobile/Responsive:
□ Responsive tokens: Use sm:, md:, lg: breakpoints (not fixed widths)
□ Touch targets: Minimum 44x44px for interactive elements
□ Mobile-first: Start with mobile styles, add breakpoint overrides

Design Tokens:
□ Colors: Use bg-background, text-foreground (not hardcoded hex)
□ Typography: Use text-h1, text-body (not arbitrary text-[16px])
□ Spacing: Use gap-4, p-6, py-section-md (not gap-[24px])

Run these commands for detailed audits:
  /a11y-audit - Accessibility compliance check
  /mobile-audit - Responsive design validation
  /security-audit - Frontend security patterns`,
    },
  };
};

/**
 * Suggest shadcn components for common UI patterns
 *
 * Reminds developers to use MCP tools for component discovery
 */
export const remindShadcnPatterns: HookCallback = async (
  input,
  _toolUseId,
  { signal: _signal }
) => {
  const extracted = extractToolInput(input, {
    eventName: "PostToolUse",
    allowedTools: ["Write"],
    filePattern: COMPONENT_PATTERN,
  });

  if (!extracted) return {};

  return {
    hookSpecificOutput: {
      hookEventName: "PostToolUse" as const,
      additionalContext: `💡 shadcn/ui Component Tips:

Search for components:
  mcp__shadcn__search_items_in_registries({ registries: ["@shadcn"], query: "..." })

View component details:
  mcp__shadcn__view_items_in_registries({ items: ["@shadcn/button"] })

Get usage examples:
  mcp__shadcn__get_item_examples_from_registries({ registries: ["@shadcn"], query: "button-demo" })

Verify implementation:
  mcp__shadcn__get_audit_checklist({})`,
    },
  };
};

/**
 * Log component quality operations for tracking
 */
export const logUIUXOperations: HookCallback = async (input, _toolUseId, { signal: _signal }) => {
  const extracted = extractToolInput(input, {
    eventName: "PostToolUse",
    allowedTools: ["Write", "Edit"],
    filePattern: ANY_COMPONENT_PATTERN,
  });

  if (!extracted) return {};

  const { filePath } = extracted;
  console.log(`[UI/UX] Component updated: ${filePath}`);

  return {};
};

/**
 * Detect shared layout elements (sidebar, navbar, header) and suggest Outlet pattern
 *
 * When components contain navigation structures that appear across multiple pages,
 * this hook reminds to use React Router's <Outlet> pattern for nested routing.
 *
 * Triggers on:
 * - Component files containing sidebar/navbar/header patterns
 * - Page files that might need layout wrappers
 */
export const detectLayoutOutletPattern: HookCallback = async (
  input,
  _toolUseId,
  { signal: _signal }
) => {
  // Check both component and page files
  const componentExtracted = extractToolInput(input, {
    eventName: "PostToolUse",
    allowedTools: ["Write", "Edit"],
    filePattern: ANY_COMPONENT_PATTERN,
  });

  const pageExtracted = extractToolInput(input, {
    eventName: "PostToolUse",
    allowedTools: ["Write", "Edit"],
    filePattern: PAGE_PATTERN,
  });

  const extracted = componentExtracted || pageExtracted;
  if (!extracted) return {};

  const { content, filePath } = extracted;

  // Check for shared layout patterns
  const detectedElements: string[] = [];

  // Check component names
  for (const pattern of SHARED_LAYOUT_PATTERNS.componentNames) {
    const match = content.match(pattern);
    if (match) {
      detectedElements.push(`Component: ${match[1]}`);
    }
  }

  // Check layout patterns
  for (const pattern of SHARED_LAYOUT_PATTERNS.layoutPatterns) {
    if (pattern.test(content)) {
      if (
        content.includes("aside") ||
        content.includes("sidebar") ||
        /w-64|w-sidebar/.test(content)
      ) {
        if (!detectedElements.some((e) => e.includes("Sidebar"))) {
          detectedElements.push("Pattern: Sidebar layout");
        }
      } else if (content.includes("<header") || /sticky.*top-0|fixed.*top-0/.test(content)) {
        if (!detectedElements.some((e) => e.includes("Header"))) {
          detectedElements.push("Pattern: Sticky/fixed header");
        }
      }
    }
  }

  // Check keywords
  for (const pattern of SHARED_LAYOUT_PATTERNS.keywords) {
    if (pattern.test(content) && !detectedElements.some((e) => pattern.test(e))) {
      const keyword = content.match(pattern)?.[0] || "layout";
      detectedElements.push(`Keyword: "${keyword}"`);
      break; // Only add one keyword match
    }
  }

  // If no shared layout elements detected, skip
  if (detectedElements.length === 0) return {};

  // Log detection
  console.log(`[UI/UX] Shared layout detected in ${filePath}: ${detectedElements.join(", ")}`);

  return {
    systemMessage: `🏗️ Layout/Outlet Pattern Detected

File: ${filePath}
Detected elements: ${detectedElements.join(", ")}

This component appears to contain shared navigation elements (sidebar, navbar, header) that should persist across multiple pages.

**Recommended: Use React Router's <Outlet> pattern**

1. Create a layout component:
\`\`\`tsx
// src/components/layouts/AppLayout.tsx
import { Outlet } from "react-router-dom";
import { Sidebar } from "@/components/Sidebar";
import { Header } from "@/components/Header";

export function AppLayout() {
  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <div className="flex flex-1 flex-col">
        <Header />
        <main className="flex-1 p-6">
          <Outlet /> {/* Child routes render here */}
        </main>
      </div>
    </div>
  );
}
\`\`\`

2. Use nested routes in App.tsx:
\`\`\`tsx
import { AppLayout } from "@/components/layouts/AppLayout";

<Routes>
  <Route element={<AppLayout />}>
    {/* All routes inside share the layout */}
    <Route path="/dashboard" element={<DashboardPage />} />
    <Route path="/settings" element={<SettingsPage />} />
    <Route path="/profile" element={<ProfilePage />} />
  </Route>
  {/* Routes outside don't have the layout */}
  <Route path="/login" element={<LoginPage />} />
</Routes>
\`\`\`

**Benefits:**
- Sidebar/header don't re-render on navigation
- Cleaner route organization
- Consistent layout across pages
- Easy to add/remove routes from layout

**If this is intentional single-page navigation**, ignore this message.`,
  };
};

// ============================================================
// COMBINED HOOKS CONFIGURATION
// ============================================================

/**
 * UI/UX validation hooks configuration
 *
 * Usage: Import and merge with other hooks in .agent/index.ts
 */
export const uiuxValidationHooks = {
  PostToolUse: [
    {
      hooks: [
        validateAccessibility,
        remindShadcnPatterns,
        logUIUXOperations,
        detectLayoutOutletPattern,
      ],
    },
  ],
};

export default uiuxValidationHooks;
