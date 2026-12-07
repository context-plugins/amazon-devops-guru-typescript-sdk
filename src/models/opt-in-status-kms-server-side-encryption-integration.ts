import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Specifies if DevOps Guru is enabled for customer managed keys. */
export const OptInStatusKmsServerSideEncryptionIntegration = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type OptInStatusKmsServerSideEncryptionIntegration =
  | (typeof OptInStatusKmsServerSideEncryptionIntegration)[keyof typeof OptInStatusKmsServerSideEncryptionIntegration]
  | (string & {});

export const optInStatusKmsServerSideEncryptionIntegrationSchema: EnumSchema<OptInStatusKmsServerSideEncryptionIntegration> =
  s.enumOf<OptInStatusKmsServerSideEncryptionIntegration>(OptInStatusKmsServerSideEncryptionIntegration);
