import { maintainx } from "../app.mjs";
import { AppAction } from "@keystrokehq/keystroke/app";
import { z } from "zod";

//#region src/actions/update-work-order.d.ts
declare const MaintainxUpdateWorkOrderInput: z.ZodObject<{
  title: z.ZodOptional<z.ZodString>;
  priority: z.ZodOptional<z.ZodString>;
  description: z.ZodOptional<z.ZodString>;
  workorder_id: z.ZodString;
}, z.core.$strip>;
declare const MaintainxUpdateWorkOrderOutput: z.ZodObject<{
  workOrder: z.ZodNullable<z.ZodObject<{
    id: z.ZodNullable<z.ZodNumber>;
    title: z.ZodNullable<z.ZodString>;
    status: z.ZodNullable<z.ZodString>;
    priority: z.ZodNullable<z.ZodString>;
    description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
  }, z.core.$loose>>;
}, z.core.$loose>;
declare const maintainxUpdateWorkOrder: AppAction<typeof MaintainxUpdateWorkOrderInput, typeof MaintainxUpdateWorkOrderOutput, typeof maintainx.credential>;
//#endregion
export { maintainxUpdateWorkOrder };
//# sourceMappingURL=update-work-order.d.mts.map