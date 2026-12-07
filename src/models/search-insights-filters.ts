import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { resourceCollectionSchema, type ResourceCollection } from "./resource-collection.js";
import { serviceCollectionSchema, type ServiceCollection } from "./service-collection.js";
import {
  severitySearchInsightsFiltersSchema,
  type SeveritySearchInsightsFilters,
} from "./severity-search-insights-filters.js";
import {
  statusSearchInsightsFiltersSchema,
  type StatusSearchInsightsFilters,
} from "./status-search-insights-filters.js";

export type SearchInsightsFilters = {
  /** An array of severity values used to search for insights. */
  severities?: SeveritySearchInsightsFilters[];
  /** An array of status values used to search for insights. */
  statuses?: StatusSearchInsightsFilters[];
  resourceCollection?: ResourceCollection;
  serviceCollection?: ServiceCollection;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const searchInsightsFiltersSchema: Schema<SearchInsightsFilters> = s.object<SearchInsightsFilters>(
  {
    severities: s.optional(s.array(s.lazy(() => severitySearchInsightsFiltersSchema))),
    statuses: s.optional(s.array(s.lazy(() => statusSearchInsightsFiltersSchema))),
    resourceCollection: s.optional(s.lazy(() => resourceCollectionSchema)),
    serviceCollection: s.optional(s.lazy(() => serviceCollectionSchema)),
    _keysMap: {
      severities: "Severities",
      statuses: "Statuses",
      resourceCollection: "ResourceCollection",
      serviceCollection: "ServiceCollection",
    },
  },
  { additionalProperties: s.json() },
);
