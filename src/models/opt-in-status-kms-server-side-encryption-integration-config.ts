import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Specifies if DevOps Guru is enabled for KMS integration. */
export const OptInStatusKmsServerSideEncryptionIntegrationConfig = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type OptInStatusKmsServerSideEncryptionIntegrationConfig =
  | (typeof OptInStatusKmsServerSideEncryptionIntegrationConfig)[keyof typeof OptInStatusKmsServerSideEncryptionIntegrationConfig]
  | (string & {});

export const optInStatusKmsServerSideEncryptionIntegrationConfigSchema: EnumSchema<OptInStatusKmsServerSideEncryptionIntegrationConfig> =
  s.enumOf<OptInStatusKmsServerSideEncryptionIntegrationConfig>(
    OptInStatusKmsServerSideEncryptionIntegrationConfig,
  );
