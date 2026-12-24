import { maintainx } from "../app.cjs";
import { AppAction } from "@keystrokehq/keystroke/app";
import { z } from "zod";

//#region src/actions/list-procedure-templates.d.ts
declare const MaintainxListProcedureTemplatesInput: z.ZodObject<{
  limit: z.ZodOptional<z.ZodNumber>;
  cursor: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
declare const MaintainxListProcedureTemplatesOutput: z.ZodObject<{
  nextCursor: z.ZodOptional<z.ZodNullable<z.ZodString>>;
  nextPageUrl: z.ZodOptional<z.ZodNullable<z.ZodString>>;
  procedureTemplates: z.ZodArray<z.ZodObject<{
    id: z.ZodNullable<z.ZodNumber>;
    title: z.ZodNullable<z.ZodString>;
  }, z.core.$loose>>;
}, z.core.$loose>;
declare const maintainxListProcedureTemplates: AppAction<typeof MaintainxListProcedureTemplatesInput, typeof MaintainxListProcedureTemplatesOutput, typeof maintainx.credential>;
//#endregion
export { maintainxListProcedureTemplates };
//# sourceMappingURL=list-procedure-templates.d.cts.map