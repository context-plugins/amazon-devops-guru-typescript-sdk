import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StatusSearchInsightsFilters = {
  Ongoing: "ONGOING",
  Closed: "CLOSED",
} as const;
export type StatusSearchInsightsFilters =
  | (typeof StatusSearchInsightsFilters)[keyof typeof StatusSearchInsightsFilters]
  | (string & {});

export const statusSearchInsightsFiltersSchema: EnumSchema<StatusSearchInsightsFilters> =
  s.enumOf<StatusSearchInsightsFilters>(StatusSearchInsightsFilters);
