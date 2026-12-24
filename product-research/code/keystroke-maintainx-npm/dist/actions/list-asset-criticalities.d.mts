import { maintainx } from "../app.mjs";
import { AppAction } from "@keystrokehq/keystroke/app";
import { z } from "zod";

//#region src/actions/list-asset-criticalities.d.ts
declare const MaintainxListAssetCriticalitiesInput: z.ZodObject<{
  label: z.ZodOptional<z.ZodString>;
  level: z.ZodOptional<z.ZodNumber>;
  limit: z.ZodOptional<z.ZodDefault<z.ZodNumber>>;
  cursor: z.ZodOptional<z.ZodString>;
  x_organization_id: z.ZodOptional<z.ZodNumber>;
}, z.core.$strip>;
declare const MaintainxListAssetCriticalitiesOutput: z.ZodObject<{
  nextCursor: z.ZodOptional<z.ZodNullable<z.ZodString>>;
  nextPageUrl: z.ZodOptional<z.ZodNullable<z.ZodString>>;
  assetCriticalities: z.ZodArray<z.ZodObject<{
    id: z.ZodNullable<z.ZodNumber>;
    label: z.ZodNullable<z.ZodString>;
    level: z.ZodNullable<z.ZodNumber>;
  }, z.core.$loose>>;
}, z.core.$loose>;
declare const maintainxListAssetCriticalities: AppAction<typeof MaintainxListAssetCriticalitiesInput, typeof MaintainxListAssetCriticalitiesOutput, typeof maintainx.credential>;
//#endregion
export { maintainxListAssetCriticalities };
//# sourceMappingURL=list-asset-criticalities.d.mts.map