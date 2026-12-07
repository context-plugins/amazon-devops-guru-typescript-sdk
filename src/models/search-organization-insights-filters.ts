import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { resourceCollectionSchema, type ResourceCollection } from "./resource-collection.js";
import {
  serviceCollectionAmazonDevOpsGuruOrganizationApiSchema,
  type ServiceCollectionAmazonDevOpsGuruOrganizationApi,
} from "./service-collection-amazon-dev-ops-guru-organization-api.js";
import {
  severitySearchOrganizationInsightsFiltersSchema,
  type SeveritySearchOrganizationInsightsFilters,
} from "./severity-search-organization-insights-filters.js";
import {
  statusSearchOrganizationInsightsFiltersSchema,
  type StatusSearchOrganizationInsightsFilters,
} from "./status-search-organization-insights-filters.js";

export type SearchOrganizationInsightsFilters = {
  /** An array of severity values used to search for insights. */
  severities?: SeveritySearchOrganizationInsightsFilters[];
  /** An array of status values used to search for insights. */
  statuses?: StatusSearchOrganizationInsightsFilters[];
  resourceCollection?: ResourceCollection;
  serviceCollection?: ServiceCollectionAmazonDevOpsGuruOrganizationApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const searchOrganizationInsightsFiltersSchema: Schema<SearchOrganizationInsightsFilters> =
  s.object<SearchOrganizationInsightsFilters>(
    {
      severities: s.optional(s.array(s.lazy(() => severitySearchOrganizationInsightsFiltersSchema))),
      statuses: s.optional(s.array(s.lazy(() => statusSearchOrganizationInsightsFiltersSchema))),
      resourceCollection: s.optional(s.lazy(() => resourceCollectionSchema)),
      serviceCollection: s.optional(s.lazy(() => serviceCollectionAmazonDevOpsGuruOrganizationApiSchema)),
      _keysMap: {
        severities: "Severities",
        statuses: "Statuses",
        resourceCollection: "ResourceCollection",
        serviceCollection: "ServiceCollection",
      },
    },
    { additionalProperties: s.json() },
  );
