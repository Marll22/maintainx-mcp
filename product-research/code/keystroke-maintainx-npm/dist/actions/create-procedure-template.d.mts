import { maintainx } from "../app.mjs";
import { AppAction } from "@keystrokehq/keystroke/app";
import { z } from "zod";

//#region src/actions/create-procedure-template.d.ts
declare const MaintainxCreateProcedureTemplateInput: z.ZodObject<{
  title: z.ZodString;
  fields: z.ZodOptional<z.ZodArray<z.ZodObject<{
    type: z.ZodEnum<{
      TEXT: "TEXT";
      NUMBER: "NUMBER";
      AMOUNT: "AMOUNT";
      UNSUPPORTED: "UNSUPPORTED";
      HEADING: "HEADING";
      FILE: "FILE";
      SIGNATURE: "SIGNATURE";
      MULTIPLE_CHOICE: "MULTIPLE_CHOICE";
      INSPECTION_CHECK: "INSPECTION_CHECK";
      YES_NO_NA: "YES_NO_NA";
      CHECKBOX: "CHECKBOX";
      CHECKLIST: "CHECKLIST";
      METER: "METER";
      DATE: "DATE";
      CYCLE_COUNT: "CYCLE_COUNT";
    }>;
    index: z.ZodOptional<z.ZodNumber>;
    label: z.ZodString;
    choices: z.ZodOptional<z.ZodArray<z.ZodString>>;
    description: z.ZodOptional<z.ZodString>;
  }, z.core.$loose>>>;
  description: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
declare const MaintainxCreateProcedureTemplateOutput: z.ZodObject<{
  id: z.ZodNullable<z.ZodNumber>;
  title: z.ZodOptional<z.ZodNullable<z.ZodString>>;
  description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, z.core.$loose>;
declare const maintainxCreateProcedureTemplate: AppAction<typeof MaintainxCreateProcedureTemplateInput, typeof MaintainxCreateProcedureTemplateOutput, typeof maintainx.credential>;
//#endregion
export { maintainxCreateProcedureTemplate };
//# sourceMappingURL=create-procedure-template.d.mts.map