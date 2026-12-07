import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The severity of the insight. For more information, see Understanding insight severities in the
 * Amazon DevOps Guru User Guide.
 */
export const SeverityVariantEyuikf = {
  Low: "LOW",
  Medium: "MEDIUM",
  High: "HIGH",
} as const;
export type SeverityVariantEyuikf =
  | (typeof SeverityVariantEyuikf)[keyof typeof SeverityVariantEyuikf]
  | (string & {});

export const severityVariantEyuikfSchema: EnumSchema<SeverityVariantEyuikf> =
  s.enumOf<SeverityVariantEyuikf>(SeverityVariantEyuikf);
