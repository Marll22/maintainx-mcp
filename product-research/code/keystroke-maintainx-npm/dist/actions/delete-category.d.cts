import { maintainx } from "../app.cjs";
import { AppAction } from "@keystrokehq/keystroke/app";
import { z } from "zod";

//#region src/actions/delete-category.d.ts
declare const MaintainxDeleteCategoryInput: z.ZodObject<{
  id: z.ZodNumber;
  skipWebhook: z.ZodOptional<z.ZodBoolean>;
}, z.core.$strip>;
declare const MaintainxDeleteCategoryOutput: z.ZodObject<{
  message: z.ZodNullable<z.ZodString>;
  success: z.ZodNullable<z.ZodBoolean>;
}, z.core.$loose>;
declare const maintainxDeleteCategory: AppAction<typeof MaintainxDeleteCategoryInput, typeof MaintainxDeleteCategoryOutput, typeof maintainx.credential>;
//#endregion
export { maintainxDeleteCategory };
//# sourceMappingURL=delete-category.d.cts.map