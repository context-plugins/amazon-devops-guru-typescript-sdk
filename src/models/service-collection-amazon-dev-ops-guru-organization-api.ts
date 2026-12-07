import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  serviceNameServiceCollectionSchema,
  type ServiceNameServiceCollection,
} from "./service-name-service-collection.js";

export type ServiceCollectionAmazonDevOpsGuruOrganizationApi = {
  /** An array of strings that each specifies the name of an Amazon Web Services service. */
  serviceNames?: ServiceNameServiceCollection[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const serviceCollectionAmazonDevOpsGuruOrganizationApiSchema: Schema<ServiceCollectionAmazonDevOpsGuruOrganizationApi> =
  s.object<ServiceCollectionAmazonDevOpsGuruOrganizationApi>(
    {
      serviceNames: s.optional(s.array(s.lazy(() => serviceNameServiceCollectionSchema))),
      _keysMap: {
        serviceNames: "ServiceNames",
      },
    },
    { additionalProperties: s.json() },
  );
