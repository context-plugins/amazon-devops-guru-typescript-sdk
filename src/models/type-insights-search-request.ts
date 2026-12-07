import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of insights you are searching for (REACTIVE or PROACTIVE). */
export const TypeInsightsSearchRequest = {
  Reactive: "REACTIVE",
  Proactive: "PROACTIVE",
} as const;
export type TypeInsightsSearchRequest =
  | (typeof TypeInsightsSearchRequest)[keyof typeof TypeInsightsSearchRequest]
  | (string & {});

export const typeInsightsSearchRequestSchema: EnumSchema<TypeInsightsSearchRequest> =
  s.enumOf<TypeInsightsSearchRequest>(TypeInsightsSearchRequest);
