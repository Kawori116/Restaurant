# Step 1: Parse Configuration

Read SETUP.md and parse all configuration values.

## Instructions

1. Read the file `SETUP.md` from the project root
2. Extract all configuration values from the YAML frontmatter or markdown table
3. Validate each value against the schema

## Required Fields

| Field | Validation |
|-------|------------|
| `project_name` | Lowercase letters, numbers, hyphens only. No spaces. |
| `project_type` | Must be "dynamic" or "static" |

## Optional Fields with Defaults

| Field | Default | Validation |
|-------|---------|------------|
| `use_auth` | true | Boolean |
| `use_api_client` | true | Boolean |
| `use_form_validation` | true | Boolean |
| `deployment` | "all" | One of: "docker", "vercel", "netlify", "all" |
| `use_custom_fonts` | false | Boolean |
| `use_lazy_images` | true | Boolean |
| `use_mock_data` | false | Boolean |
| `dev_port` | 5173 | Number between 1024-65535 |
| `design_pages` | "none" | Comma-separated string or "none" |

## Library Choices (Section 11)

Parse these from SETUP.md Section 11 headers. Used for integration suggestions.

| Field | Default | Options |
|-------|---------|---------|
| `data_tables` | "none" | "tanstack-table", "ag-grid", "none" |
| `charts` | "none" | "recharts", "chart-js", "nivo", "none" |
| `date_handling` | "none" | "date-fns", "dayjs", "none" |
| `animations` | "none" | "framer-motion", "none" |
| `rich_text_editor` | "none" | "tiptap", "lexical", "none" |

**Note:** These fields are optional. If Section 11 doesn't exist or a library isn't specified, use "none" as default.

## Output Format

Return a JSON object:

```json
{
  "status": "success",
  "config": {
    "project_name": "string",
    "project_type": "dynamic|static",
    "use_auth": true,
    "use_api_client": true,
    "use_form_validation": true,
    "deployment": "all",
    "use_custom_fonts": false,
    "use_lazy_images": true,
    "use_mock_data": false,
    "dev_port": 5173,
    "design_pages": ["page1", "page2"] | [],
    "data_tables": "none",
    "charts": "none",
    "date_handling": "none",
    "animations": "none",
    "rich_text_editor": "none"
  },
  "validationErrors": [],
  "nextStep": "Execute module deletions"
}
```

## Validation Errors

If validation fails, return:

```json
{
  "status": "error",
  "config": null,
  "validationErrors": [
    "project_name: Contains invalid characters",
    "dev_port: Must be between 1024 and 65535"
  ],
  "nextStep": "Fix SETUP.md configuration"
}
```

## Notes

- Parse design_pages into an array (split by comma, trim whitespace, lowercase, replace spaces with hyphens)
- If design_pages is "none" or empty, return empty array
- Apply defaults for missing optional fields
- Static projects ignore use_auth and use_api_client settings
