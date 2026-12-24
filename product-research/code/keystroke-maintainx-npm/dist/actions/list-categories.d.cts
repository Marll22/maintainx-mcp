import { maintainx } from "../app.cjs";
import { AppAction } from "@keystrokehq/keystroke/app";
import { z } from "zod";

//#region src/actions/list-categories.d.ts
declare const MaintainxListCategoriesInput: z.ZodObject<{
  limit: z.ZodOptional<z.ZodNumber>;
  cursor: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
declare const MaintainxListCategoriesOutput: z.ZodObject<{
  categories: z.ZodArray<z.ZodObject<{
    id: z.ZodNullable<z.ZodNumber>;
    label: z.ZodNullable<z.ZodString>;
    description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
  }, z.core.$loose>>;
  nextCursor: z.ZodOptional<z.ZodNullable<z.ZodString>>;
  nextPageUrl: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, z.core.$loose>;
declare const maintainxListCategories: AppAction<typeof MaintainxListCategoriesInput, typeof MaintainxListCategoriesOutput, typeof maintainx.credential>;
//#endregion
export { maintainxListCategories };
//# sourceMappingURL=list-categories.d.cts.map