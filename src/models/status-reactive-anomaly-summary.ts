import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the reactive anomaly. */
export const StatusReactiveAnomalySummary = {
  Ongoing: "ONGOING",
  Closed: "CLOSED",
} as const;
export type StatusReactiveAnomalySummary =
  | (typeof StatusReactiveAnomalySummary)[keyof typeof StatusReactiveAnomalySummary]
  | (string & {});

export const statusReactiveAnomalySummarySchema: EnumSchema<StatusReactiveAnomalySummary> =
  s.enumOf<StatusReactiveAnomalySummary>(StatusReactiveAnomalySummary);
