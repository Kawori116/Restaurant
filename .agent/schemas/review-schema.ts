// Shared schema and types for structured code review output

export interface ReviewIssue {
  severity: "low" | "medium" | "high" | "critical";
  category: "bug" | "security" | "performance" | "style";
  file: string;
  line?: number;
  description: string;
  suggestion?: string;
}

export interface ReviewResult {
  issues: ReviewIssue[];
  summary: string;
  overallScore: number;
}

export const reviewSchema = {
  type: "object",
  properties: {
    issues: {
      type: "array",
      items: {
        type: "object",
        properties: {
          severity: { type: "string", enum: ["low", "medium", "high", "critical"] },
          category: { type: "string", enum: ["bug", "security", "performance", "style"] },
          file: { type: "string" },
          line: { type: "number" },
          description: { type: "string" },
          suggestion: { type: "string" },
        },
        required: ["severity", "category", "file", "description"],
      },
    },
    summary: { type: "string" },
    overallScore: { type: "number" },
  },
  required: ["issues", "summary", "overallScore"],
};
