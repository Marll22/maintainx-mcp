import { maintainx } from "../app.mjs";
import { AppAction } from "@keystrokehq/keystroke/app";
import { z } from "zod";

//#region src/actions/delete-assets.d.ts
declare const MaintainxDeleteAssetsInput: z.ZodObject<{
  id: z.ZodNumber;
  skipWebhook: z.ZodOptional<z.ZodBoolean>;
}, z.core.$strip>;
declare const MaintainxDeleteAssetsOutput: z.ZodObject<{
  message: z.ZodNullable<z.ZodString>;
  success: z.ZodNullable<z.ZodBoolean>;
}, z.core.$loose>;
declare const maintainxDeleteAssets: AppAction<typeof MaintainxDeleteAssetsInput, typeof MaintainxDeleteAssetsOutput, typeof maintainx.credential>;
//#endregion
export { maintainxDeleteAssets };
//# sourceMappingURL=delete-assets.d.mts.map