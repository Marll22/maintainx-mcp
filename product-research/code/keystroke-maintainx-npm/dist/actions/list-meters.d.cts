import { maintainx } from "../app.cjs";
import { AppAction } from "@keystrokehq/keystroke/app";
import { z } from "zod";

//#region src/actions/list-meters.d.ts
declare const MaintainxListMetersInput: z.ZodObject<{
  limit: z.ZodOptional<z.ZodNumber>;
  cursor: z.ZodOptional<z.ZodString>;
  expand: z.ZodOptional<z.ZodArray<z.ZodString>>;
  measurement_type: z.ZodOptional<z.ZodEnum<{
    MANUAL: "MANUAL";
    IOT_DEVICE: "IOT_DEVICE";
    AUTOMATED_SENSOR: "AUTOMATED_SENSOR";
  }>>;
  x_organization_id: z.ZodOptional<z.ZodNumber>;
}, z.core.$strip>;
declare const MaintainxListMetersOutput: z.ZodObject<{
  meters: z.ZodArray<z.ZodObject<{
    id: z.ZodNullable<z.ZodNumber>;
    name: z.ZodNullable<z.ZodString>;
    unit: z.ZodNullable<z.ZodString>;
    asset: z.ZodOptional<z.ZodNullable<z.ZodObject<{
      id: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
      name: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$loose>>>;
    location: z.ZodOptional<z.ZodNullable<z.ZodObject<{
      id: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
      name: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$loose>>>;
    lastReading: z.ZodOptional<z.ZodNullable<z.ZodObject<{
      value: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
      timestamp: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$loose>>>;
    measurementType: z.ZodNullable<z.ZodString>;
  }, z.core.$loose>>;
  nextCursor: z.ZodOptional<z.ZodNullable<z.ZodString>>;
  nextPageUrl: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, z.core.$loose>;
declare const maintainxListMeters: AppAction<typeof MaintainxListMetersInput, typeof MaintainxListMetersOutput, typeof maintainx.credential>;
//#endregion
export { maintainxListMeters };
//# sourceMappingURL=list-meters.d.cts.map