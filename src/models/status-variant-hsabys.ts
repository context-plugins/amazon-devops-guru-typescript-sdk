import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the anomaly. */
export const StatusVariantHsabys = {
  Ongoing: "ONGOING",
  Closed: "CLOSED",
} as const;
export type StatusVariantHsabys =
  | (typeof StatusVariantHsabys)[keyof typeof StatusVariantHsabys]
  | (string & {});

export const statusVariantHsabysSchema: EnumSchema<StatusVariantHsabys> =
  s.enumOf<StatusVariantHsabys>(StatusVariantHsabys);
