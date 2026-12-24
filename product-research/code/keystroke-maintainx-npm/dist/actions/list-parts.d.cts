import { maintainx } from "../app.cjs";
import { AppAction } from "@keystrokehq/keystroke/app";
import { z } from "zod";

//#region src/actions/list-parts.d.ts
declare const MaintainxListPartsInput: z.ZodObject<{
  limit: z.ZodOptional<z.ZodNumber>;
  cursor: z.ZodOptional<z.ZodString>;
  locationId: z.ZodOptional<z.ZodNumber>;
}, z.core.$strip>;
declare const MaintainxListPartsOutput: z.ZodObject<{
  parts: z.ZodArray<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
  nextCursor: z.ZodOptional<z.ZodNullable<z.ZodString>>;
  nextPageUrl: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, z.core.$loose>;
declare const maintainxListParts: AppAction<typeof MaintainxListPartsInput, typeof MaintainxListPartsOutput, typeof maintainx.credential>;
//#endregion
export { maintainxListParts };
//# sourceMappingURL=list-parts.d.cts.map