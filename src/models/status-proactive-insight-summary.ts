import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the proactive insight. */
export const StatusProactiveInsightSummary = {
  Ongoing: "ONGOING",
  Closed: "CLOSED",
} as const;
export type StatusProactiveInsightSummary =
  | (typeof StatusProactiveInsightSummary)[keyof typeof StatusProactiveInsightSummary]
  | (string & {});

export const statusProactiveInsightSummarySchema: EnumSchema<StatusProactiveInsightSummary> =
  s.enumOf<StatusProactiveInsightSummary>(StatusProactiveInsightSummary);
