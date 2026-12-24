import { maintainx } from "../app.cjs";
import { AppAction } from "@keystrokehq/keystroke/app";
import { z } from "zod";

//#region src/actions/get-category.d.ts
declare const MaintainxGetCategoryInput: z.ZodObject<{
  id: z.ZodNumber;
}, z.core.$strip>;
declare const MaintainxGetCategoryOutput: z.ZodObject<{
  category: z.ZodNullable<z.ZodObject<{
    id: z.ZodNullable<z.ZodNumber>;
    label: z.ZodNullable<z.ZodString>;
    updatedAt: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    workOrderCount: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
  }, z.core.$loose>>;
}, z.core.$loose>;
declare const maintainxGetCategory: AppAction<typeof MaintainxGetCategoryInput, typeof MaintainxGetCategoryOutput, typeof maintainx.credential>;
//#endregion
export { maintainxGetCategory };
//# sourceMappingURL=get-category.d.cts.map