import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const SeveritySearchOrganizationInsightsFilters = {
  Low: "LOW",
  Medium: "MEDIUM",
  High: "HIGH",
} as const;
export type SeveritySearchOrganizationInsightsFilters =
  | (typeof SeveritySearchOrganizationInsightsFilters)[keyof typeof SeveritySearchOrganizationInsightsFilters]
  | (string & {});

export const severitySearchOrganizationInsightsFiltersSchema: EnumSchema<SeveritySearchOrganizationInsightsFilters> =
  s.enumOf<SeveritySearchOrganizationInsightsFilters>(SeveritySearchOrganizationInsightsFilters);
