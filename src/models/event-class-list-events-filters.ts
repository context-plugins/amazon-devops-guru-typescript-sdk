import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The class of the events you want to filter for, such as an infrastructure change, a deployment,
 * or a schema change.
 */
export const EventClassListEventsFilters = {
  Infrastructure: "INFRASTRUCTURE",
  Deployment: "DEPLOYMENT",
  SecurityChange: "SECURITY_CHANGE",
  ConfigChange: "CONFIG_CHANGE",
  SchemaChange: "SCHEMA_CHANGE",
} as const;
export type EventClassListEventsFilters =
  | (typeof EventClassListEventsFilters)[keyof typeof EventClassListEventsFilters]
  | (string & {});

export const eventClassListEventsFiltersSchema: EnumSchema<EventClassListEventsFilters> =
  s.enumOf<EventClassListEventsFilters>(EventClassListEventsFilters);
