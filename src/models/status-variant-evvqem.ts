import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of a reactive insight. */
export const StatusVariantEvvqem = {
  Ongoing: "ONGOING",
  Closed: "CLOSED",
} as const;
export type StatusVariantEvvqem =
  | (typeof StatusVariantEvvqem)[keyof typeof StatusVariantEvvqem]
  | (string & {});

export const statusVariantEvvqemSchema: EnumSchema<StatusVariantEvvqem> =
  s.enumOf<StatusVariantEvvqem>(StatusVariantEvvqem);
