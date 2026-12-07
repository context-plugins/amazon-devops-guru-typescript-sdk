import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { insightTimeRangeSchema, type InsightTimeRange } from "./insight-time-range.js";
import { resourceCollectionSchema, type ResourceCollection } from "./resource-collection.js";
import {
  serviceCollectionAmazonDevOpsGuruOrganizationApiSchema,
  type ServiceCollectionAmazonDevOpsGuruOrganizationApi,
} from "./service-collection-amazon-dev-ops-guru-organization-api.js";
import { severityVariantEyuikfSchema, type SeverityVariantEyuikf } from "./severity-variant-eyuikf.js";
import {
  statusReactiveInsightSummarySchema,
  type StatusReactiveInsightSummary,
} from "./status-reactive-insight-summary.js";

export type ReactiveInsightSummaryAmazonDevOpsGuruOrganizationApi = {
  /** The ID of a reactive summary. */
  id?: string;
  /** The name of a reactive insight. */
  name?: string;
  /**
   * The severity of the insight. For more information, see Understanding insight severities in the
   * Amazon DevOps Guru User Guide.
   */
  severity?: SeverityVariantEyuikf;
  /** The status of a reactive insight. */
  status?: StatusReactiveInsightSummary;
  insightTimeRange?: InsightTimeRange;
  resourceCollection?: ResourceCollection;
  serviceCollection?: ServiceCollectionAmazonDevOpsGuruOrganizationApi;
  /**
   * The Amazon Resource Names (ARNs) of the Amazon Web Services resources that generated this
   * insight.
   */
  associatedResourceArns?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const reactiveInsightSummaryAmazonDevOpsGuruOrganizationApiSchema: Schema<ReactiveInsightSummaryAmazonDevOpsGuruOrganizationApi> =
  s.object<ReactiveInsightSummaryAmazonDevOpsGuruOrganizationApi>(
    {
      id: s.optional(s.string()),
      name: s.optional(s.string()),
      severity: s.optional(s.lazy(() => severityVariantEyuikfSchema)),
      status: s.optional(s.lazy(() => statusReactiveInsightSummarySchema)),
      insightTimeRange: s.optional(s.lazy(() => insightTimeRangeSchema)),
      resourceCollection: s.optional(s.lazy(() => resourceCollectionSchema)),
      serviceCollection: s.optional(s.lazy(() => serviceCollectionAmazonDevOpsGuruOrganizationApiSchema)),
      associatedResourceArns: s.optional(s.array(s.string())),
      _keysMap: {
        id: "Id",
        name: "Name",
        severity: "Severity",
        status: "Status",
        insightTimeRange: "InsightTimeRange",
        resourceCollection: "ResourceCollection",
        serviceCollection: "ServiceCollection",
        associatedResourceArns: "AssociatedResourceArns",
      },
    },
    { additionalProperties: s.json() },
  );
