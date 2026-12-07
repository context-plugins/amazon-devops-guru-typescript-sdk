import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const SeveritySearchInsightsFilters = {
  Low: "LOW",
  Medium: "MEDIUM",
  High: "HIGH",
} as const;
export type SeveritySearchInsightsFilters =
  | (typeof SeveritySearchInsightsFilters)[keyof typeof SeveritySearchInsightsFilters]
  | (string & {});

export const severitySearchInsightsFiltersSchema: EnumSchema<SeveritySearchInsightsFilters> =
  s.enumOf<SeveritySearchInsightsFilters>(SeveritySearchInsightsFilters);
