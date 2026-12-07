import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of insights you are searching for (REACTIVE or PROACTIVE). */
export const TypeOrganizationInsightsSearchRequest = {
  Reactive: "REACTIVE",
  Proactive: "PROACTIVE",
} as const;
export type TypeOrganizationInsightsSearchRequest =
  | (typeof TypeOrganizationInsightsSearchRequest)[keyof typeof TypeOrganizationInsightsSearchRequest]
  | (string & {});

export const typeOrganizationInsightsSearchRequestSchema: EnumSchema<TypeOrganizationInsightsSearchRequest> =
  s.enumOf<TypeOrganizationInsightsSearchRequest>(TypeOrganizationInsightsSearchRequest);
