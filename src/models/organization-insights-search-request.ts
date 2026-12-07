import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  searchOrganizationInsightsFiltersSchema,
  type SearchOrganizationInsightsFilters,
} from "./search-organization-insights-filters.js";
import { startTimeRangeSchema, type StartTimeRange } from "./start-time-range.js";
import {
  typeOrganizationInsightsSearchRequestSchema,
  type TypeOrganizationInsightsSearchRequest,
} from "./type-organization-insights-search-request.js";

export type OrganizationInsightsSearchRequest = {
  /** The ID of the Amazon Web Services account. */
  accountIds: string[];
  startTimeRange: StartTimeRange;
  filters?: SearchOrganizationInsightsFilters;
  /**
   * The maximum number of results to return with a single call. To retrieve the remaining results,
   * make another call with the returned nextToken value.
   */
  maxResults?: number;
  /**
   * The pagination token to use to retrieve the next page of results for this operation. If this
   * value is null, it retrieves the first page.
   */
  nextToken?: string;
  /** The type of insights you are searching for (REACTIVE or PROACTIVE). */
  type: TypeOrganizationInsightsSearchRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const organizationInsightsSearchRequestSchema: Schema<OrganizationInsightsSearchRequest> =
  s.object<OrganizationInsightsSearchRequest>(
    {
      accountIds: s.array(s.string()),
      startTimeRange: startTimeRangeSchema,
      filters: s.optional(s.lazy(() => searchOrganizationInsightsFiltersSchema)),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      type: typeOrganizationInsightsSearchRequestSchema,
      _keysMap: {
        accountIds: "AccountIds",
        startTimeRange: "StartTimeRange",
        filters: "Filters",
        maxResults: "MaxResults",
        nextToken: "NextToken",
        type: "Type",
      },
    },
    { additionalProperties: s.json() },
  );
