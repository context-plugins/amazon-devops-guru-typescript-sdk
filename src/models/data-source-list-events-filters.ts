import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The source, AWS_CLOUD_TRAIL or AWS_CODE_DEPLOY, of the events you want returned. */
export const DataSourceListEventsFilters = {
  AwsCloudTrail: "AWS_CLOUD_TRAIL",
  AwsCodeDeploy: "AWS_CODE_DEPLOY",
} as const;
export type DataSourceListEventsFilters =
  | (typeof DataSourceListEventsFilters)[keyof typeof DataSourceListEventsFilters]
  | (string & {});

export const dataSourceListEventsFiltersSchema: EnumSchema<DataSourceListEventsFilters> =
  s.enumOf<DataSourceListEventsFilters>(DataSourceListEventsFilters);
