import { maintainx } from "../app.mjs";
import { AppAction } from "@keystrokehq/keystroke/app";
import { z } from "zod";

//#region src/actions/list-assets.d.ts
declare const MaintainxListAssetsInput: z.ZodObject<{
  limit: z.ZodOptional<z.ZodDefault<z.ZodNumber>>;
  cursor: z.ZodOptional<z.ZodString>;
  expand: z.ZodOptional<z.ZodArray<z.ZodString>>;
  location_id: z.ZodOptional<z.ZodNumber>;
  custom_field_name: z.ZodOptional<z.ZodArray<z.ZodString>>;
}, z.core.$strip>;
declare const MaintainxListAssetsOutput: z.ZodObject<{
  assets: z.ZodArray<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
  nextCursor: z.ZodOptional<z.ZodNullable<z.ZodString>>;
  nextPageUrl: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, z.core.$loose>;
declare const maintainxListAssets: AppAction<typeof MaintainxListAssetsInput, typeof MaintainxListAssetsOutput, typeof maintainx.credential>;
//#endregion
export { maintainxListAssets };
//# sourceMappingURL=list-assets.d.mts.map