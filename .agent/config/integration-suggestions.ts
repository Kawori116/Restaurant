/**
 * Integration Suggestions Mapping
 *
 * Maps library choices, feature flags, and deployment targets
 * to recommended MCP servers, plugins, and skills.
 */

export type IntegrationType = "mcp_server" | "plugin" | "skill";

export interface IntegrationSuggestion {
  type: IntegrationType;
  name: string;
  description: string;
  installCmd?: string;
  claudeCodeCmd?: string;
  configExample?: string;
  usageExample?: string;
  documentation?: string;
  priority: "recommended" | "optional";
}

export interface SuggestionMapping {
  libraries: {
    data_tables: Record<string, IntegrationSuggestion[]>;
    charts: Record<string, IntegrationSuggestion[]>;
    date_handling: Record<string, IntegrationSuggestion[]>;
    animations: Record<string, IntegrationSuggestion[]>;
    rich_text_editor: Record<string, IntegrationSuggestion[]>;
  };
  features: {
    use_auth: IntegrationSuggestion[];
    use_api_client: IntegrationSuggestion[];
    use_form_validation: IntegrationSuggestion[];
  };
  deployment: Record<string, IntegrationSuggestion[]>;
  universal: IntegrationSuggestion[];
}

export const INTEGRATION_SUGGESTIONS: SuggestionMapping = {
  libraries: {
    data_tables: {
      "tanstack-table": [
        {
          type: "mcp_server",
          name: "shadcn",
          description: "Access shadcn/ui DataTable patterns and components",
          configExample: `{
  "mcpServers": {
    "shadcn": {
      "command": "npx",
      "args": ["-y", "@anthropic-ai/shadcn-mcp"]
    }
  }
}`,
          usageExample: "Use mcp__shadcn__search_items_in_registries to find table components",
          documentation: "https://github.com/anthropics/shadcn-mcp",
          priority: "recommended",
        },
      ],
      "ag-grid": [
        {
          type: "skill",
          name: "ag-grid-patterns",
          description: "AG Grid enterprise patterns, column definitions, and cell renderers",
          priority: "optional",
        },
      ],
    },

    charts: {
      recharts: [
        {
          type: "skill",
          name: "data-visualization",
          description: "Chart implementation patterns with Recharts responsive containers",
          priority: "optional",
        },
      ],
      "chart-js": [
        {
          type: "skill",
          name: "chartjs-patterns",
          description: "Chart.js configuration and plugin patterns",
          priority: "optional",
        },
      ],
      nivo: [
        {
          type: "skill",
          name: "nivo-patterns",
          description: "Nivo chart theming and responsive patterns",
          priority: "optional",
        },
      ],
    },

    date_handling: {
      "date-fns": [
        {
          type: "skill",
          name: "date-utils",
          description: "Date formatting and manipulation patterns with date-fns",
          priority: "optional",
        },
      ],
      dayjs: [
        {
          type: "skill",
          name: "date-utils",
          description: "Date formatting and manipulation patterns with dayjs",
          priority: "optional",
        },
      ],
    },

    animations: {
      "framer-motion": [
        {
          type: "skill",
          name: "animation-patterns",
          description: "Framer Motion variants, gestures, and layout animations",
          priority: "optional",
        },
      ],
    },

    rich_text_editor: {
      tiptap: [
        {
          type: "skill",
          name: "rich-text-editor",
          description: "Tiptap ProseMirror extensions and custom nodes",
          priority: "optional",
        },
      ],
      lexical: [
        {
          type: "skill",
          name: "rich-text-editor",
          description: "Lexical editor plugins and custom nodes",
          priority: "optional",
        },
      ],
    },
  },

  features: {
    use_auth: [
      {
        type: "skill",
        name: "auth-patterns",
        description: "JWT authentication, session management, and RBAC patterns",
        priority: "recommended",
      },
    ],
    use_api_client: [
      {
        type: "mcp_server",
        name: "fetch",
        description: "Enhanced HTTP fetching for API development and testing",
        configExample: `{
  "mcpServers": {
    "fetch": {
      "command": "npx",
      "args": ["-y", "@anthropic-ai/fetch-mcp"]
    }
  }
}`,
        priority: "optional",
      },
    ],
    use_form_validation: [
      {
        type: "skill",
        name: "form-patterns",
        description: "React Hook Form + Zod validation patterns",
        priority: "optional",
      },
    ],
  },

  deployment: {
    vercel: [
      {
        type: "plugin",
        name: "vercel",
        description: "Deploy and manage Vercel deployments from Claude Code",
        installCmd: "claude plugins install vercel@claude-plugins-official",
        claudeCodeCmd: "/vercel:deploy, /vercel:logs, /vercel:setup",
        documentation: "https://vercel.com/docs",
        priority: "recommended",
      },
    ],
    docker: [
      {
        type: "mcp_server",
        name: "docker",
        description: "Docker container management and debugging",
        configExample: `{
  "mcpServers": {
    "docker": {
      "command": "docker",
      "args": ["run", "-i", "--rm", "mcp/docker"]
    }
  }
}`,
        priority: "optional",
      },
    ],
    netlify: [
      {
        type: "skill",
        name: "netlify-deploy",
        description: "Netlify deployment patterns and configuration",
        priority: "optional",
      },
    ],
  },

  universal: [
    {
      type: "plugin",
      name: "commit-commands",
      description: "Git commit and PR workflows with conventional commits",
      installCmd: "claude plugins install commit-commands@claude-plugins-official",
      claudeCodeCmd: "/commit, /commit-push-pr, /clean_gone",
      priority: "recommended",
    },
    {
      type: "plugin",
      name: "code-review",
      description: "Code review for pull requests",
      installCmd: "claude plugins install code-review@claude-plugins-official",
      claudeCodeCmd: "/code-review",
      priority: "recommended",
    },
    {
      type: "plugin",
      name: "frontend-design",
      description: "Create distinctive, production-grade frontend interfaces",
      installCmd: "claude plugins install frontend-design@claude-plugins-official",
      claudeCodeCmd: "/frontend-design",
      priority: "recommended",
    },
    {
      type: "mcp_server",
      name: "shadcn",
      description: "shadcn/ui component library access and search",
      configExample: `{
  "mcpServers": {
    "shadcn": {
      "command": "npx",
      "args": ["-y", "@anthropic-ai/shadcn-mcp"]
    }
  }
}`,
      usageExample: `// Search for accessible components
mcp__shadcn__search_items_in_registries({ registries: ["@shadcn"], query: "button" })

// View component with accessibility info
mcp__shadcn__view_items_in_registries({ items: ["@shadcn/button"] })

// Get examples with usage patterns
mcp__shadcn__get_item_examples_from_registries({ registries: ["@shadcn"], query: "button-demo" })

// Get install command
mcp__shadcn__get_add_command_for_items({ items: ["@shadcn/button"] })

// Audit checklist after adding components
mcp__shadcn__get_audit_checklist({})`,
      documentation: "https://ui.shadcn.com",
      priority: "recommended",
    },
    {
      type: "skill",
      name: "screenshot-to-code",
      description: "Convert design screenshots to production React components",
      priority: "recommended",
    },
    // UI/UX Quality Plugins
    {
      type: "plugin",
      name: "frontend-mobile-development",
      description:
        "Mobile-first development patterns, responsive testing, touch-friendly UI guidelines",
      installCmd: "claude plugins install frontend-mobile-development@claude-plugins-official",
      claudeCodeCmd: "/mobile-audit, /responsive-check",
      priority: "recommended",
    },
    {
      type: "plugin",
      name: "frontend-mobile-security",
      description:
        "Frontend security validation, XSS prevention, secure data handling for mobile/web",
      installCmd: "claude plugins install frontend-mobile-security@claude-plugins-official",
      claudeCodeCmd: "/security-audit, /xss-check",
      priority: "recommended",
    },
    {
      type: "plugin",
      name: "accessibility-compliance",
      description:
        "WCAG 2.1 compliance checking, screen reader compatibility, keyboard navigation validation",
      installCmd: "claude plugins install accessibility-compliance@claude-plugins-official",
      claudeCodeCmd: "/a11y-audit, /wcag-check",
      priority: "recommended",
    },
  ],
};
