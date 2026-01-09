/**
 * Suggestion Collector
 *
 * Analyzes parsed configuration and collects relevant
 * integration suggestions based on user choices.
 */

import {
  INTEGRATION_SUGGESTIONS,
  IntegrationSuggestion,
  IntegrationType,
} from "./integration-suggestions";

/**
 * Extended setup config with library choices
 */
export interface SetupConfigWithLibraries {
  project_name: string;
  project_type: "dynamic" | "static";
  use_auth: boolean;
  use_api_client: boolean;
  use_form_validation: boolean;
  deployment: "docker" | "vercel" | "netlify" | "all";
  use_custom_fonts: boolean;
  use_lazy_images: boolean;
  use_mock_data: boolean;
  dev_port: number;
  design_pages: string[];
  // Library choices (Section 11)
  data_tables?: "tanstack-table" | "ag-grid" | "none";
  charts?: "recharts" | "chart-js" | "nivo" | "none";
  date_handling?: "date-fns" | "dayjs" | "none";
  animations?: "framer-motion" | "none";
  rich_text_editor?: "tiptap" | "lexical" | "none";
}

/**
 * Organized collection of suggestions
 */
export interface CollectedSuggestions {
  byType: {
    mcp_server: IntegrationSuggestion[];
    plugin: IntegrationSuggestion[];
    skill: IntegrationSuggestion[];
  };
  recommended: IntegrationSuggestion[];
  optional: IntegrationSuggestion[];
  all: IntegrationSuggestion[];
}

/**
 * Collects integration suggestions based on parsed config
 */
export function collectSuggestions(config: SetupConfigWithLibraries): CollectedSuggestions {
  const suggestionsMap = new Map<string, IntegrationSuggestion>();

  // Helper to add suggestion (deduplicates by name)
  const addSuggestion = (suggestion: IntegrationSuggestion) => {
    const key = `${suggestion.type}:${suggestion.name}`;
    if (!suggestionsMap.has(key)) {
      suggestionsMap.set(key, suggestion);
    }
  };

  // 1. Add universal recommendations (always included)
  INTEGRATION_SUGGESTIONS.universal.forEach(addSuggestion);

  // 2. Check library choices
  const { libraries } = INTEGRATION_SUGGESTIONS;

  // Data tables
  if (config.data_tables && config.data_tables !== "none") {
    const libSuggestions = libraries.data_tables[config.data_tables];
    libSuggestions?.forEach(addSuggestion);
  }

  // Charts
  if (config.charts && config.charts !== "none") {
    const libSuggestions = libraries.charts[config.charts];
    libSuggestions?.forEach(addSuggestion);
  }

  // Date handling
  if (config.date_handling && config.date_handling !== "none") {
    const libSuggestions = libraries.date_handling[config.date_handling];
    libSuggestions?.forEach(addSuggestion);
  }

  // Animations
  if (config.animations && config.animations !== "none") {
    const libSuggestions = libraries.animations[config.animations];
    libSuggestions?.forEach(addSuggestion);
  }

  // Rich text editor
  if (config.rich_text_editor && config.rich_text_editor !== "none") {
    const libSuggestions = libraries.rich_text_editor[config.rich_text_editor];
    libSuggestions?.forEach(addSuggestion);
  }

  // 3. Check feature flags
  const { features } = INTEGRATION_SUGGESTIONS;

  if (config.use_auth) {
    features.use_auth?.forEach(addSuggestion);
  }

  if (config.use_api_client) {
    features.use_api_client?.forEach(addSuggestion);
  }

  if (config.use_form_validation) {
    features.use_form_validation?.forEach(addSuggestion);
  }

  // 4. Check deployment target
  const { deployment } = INTEGRATION_SUGGESTIONS;

  if (config.deployment) {
    const targets =
      config.deployment === "all" ? ["docker", "vercel", "netlify"] : [config.deployment];

    targets.forEach((target) => {
      deployment[target]?.forEach(addSuggestion);
    });
  }

  // 5. Convert to array and organize
  const all = Array.from(suggestionsMap.values());

  return {
    byType: {
      mcp_server: all.filter((s) => s.type === "mcp_server"),
      plugin: all.filter((s) => s.type === "plugin"),
      skill: all.filter((s) => s.type === "skill"),
    },
    recommended: all.filter((s) => s.priority === "recommended"),
    optional: all.filter((s) => s.priority === "optional"),
    all,
  };
}

/**
 * Format suggestions for console output
 */
export function formatSuggestionsForConsole(suggestions: CollectedSuggestions): string {
  const lines: string[] = [];

  if (suggestions.recommended.length > 0) {
    lines.push(`Found ${suggestions.recommended.length} recommended integrations:`);
    suggestions.recommended.forEach((s) => {
      lines.push(`  [${s.type}] ${s.name}: ${s.description}`);
    });
  }

  if (suggestions.optional.length > 0) {
    lines.push("");
    lines.push(`Plus ${suggestions.optional.length} optional integrations.`);
  }

  return lines.join("\n");
}
