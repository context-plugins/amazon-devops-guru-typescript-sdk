import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of a reactive insight. */
export const StatusReactiveInsightSummary = {
  Ongoing: "ONGOING",
  Closed: "CLOSED",
} as const;
export type StatusReactiveInsightSummary =
  | (typeof StatusReactiveInsightSummary)[keyof typeof StatusReactiveInsightSummary]
  | (string & {});

export const statusReactiveInsightSummarySchema: EnumSchema<StatusReactiveInsightSummary> =
  s.enumOf<StatusReactiveInsightSummary>(StatusReactiveInsightSummary);
