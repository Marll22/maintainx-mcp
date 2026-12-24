import { maintainx } from "../app.mjs";
import { AppAction } from "@keystrokehq/keystroke/app";
import { z } from "zod";

//#region src/actions/create-category.d.ts
declare const MaintainxCreateCategoryInput: z.ZodObject<{
  label: z.ZodString;
  description: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
declare const MaintainxCreateCategoryOutput: z.ZodObject<{
  category: z.ZodNullable<z.ZodObject<{
    id: z.ZodNullable<z.ZodNumber>;
    label: z.ZodNullable<z.ZodString>;
    description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
  }, z.core.$loose>>;
}, z.core.$loose>;
declare const maintainxCreateCategory: AppAction<typeof MaintainxCreateCategoryInput, typeof MaintainxCreateCategoryOutput, typeof maintainx.credential>;
//#endregion
export { maintainxCreateCategory };
//# sourceMappingURL=create-category.d.mts.map