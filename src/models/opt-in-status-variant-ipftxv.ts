import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies if DevOps Guru is configured to perform log anomaly detection on CloudWatch log groups.
 */
export const OptInStatusVariantIpftxv = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type OptInStatusVariantIpftxv =
  | (typeof OptInStatusVariantIpftxv)[keyof typeof OptInStatusVariantIpftxv]
  | (string & {});

export const optInStatusVariantIpftxvSchema: EnumSchema<OptInStatusVariantIpftxv> =
  s.enumOf<OptInStatusVariantIpftxv>(OptInStatusVariantIpftxv);
