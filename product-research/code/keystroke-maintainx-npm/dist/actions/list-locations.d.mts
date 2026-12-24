import { maintainx } from "../app.mjs";
import { AppAction } from "@keystrokehq/keystroke/app";
import { z } from "zod";

//#region src/actions/list-locations.d.ts
declare const MaintainxListLocationsInput: z.ZodObject<{
  limit: z.ZodOptional<z.ZodDefault<z.ZodNumber>>;
  cursor: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
declare const MaintainxListLocationsOutput: z.ZodObject<{
  locations: z.ZodArray<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
  nextCursor: z.ZodOptional<z.ZodNullable<z.ZodString>>;
  nextPageUrl: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, z.core.$loose>;
declare const maintainxListLocations: AppAction<typeof MaintainxListLocationsInput, typeof MaintainxListLocationsOutput, typeof maintainx.credential>;
//#endregion
export { maintainxListLocations };
//# sourceMappingURL=list-locations.d.mts.map