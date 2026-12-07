import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StatusSearchOrganizationInsightsFilters = {
  Ongoing: "ONGOING",
  Closed: "CLOSED",
} as const;
export type StatusSearchOrganizationInsightsFilters =
  | (typeof StatusSearchOrganizationInsightsFilters)[keyof typeof StatusSearchOrganizationInsightsFilters]
  | (string & {});

export const statusSearchOrganizationInsightsFiltersSchema: EnumSchema<StatusSearchOrganizationInsightsFilters> =
  s.enumOf<StatusSearchOrganizationInsightsFilters>(StatusSearchOrganizationInsightsFilters);
