import { maintainx } from "../app.mjs";
import { AppAction } from "@keystrokehq/keystroke/app";
import { z } from "zod";

//#region src/actions/create-work-order.d.ts
declare const MaintainxCreateWorkOrderInput: z.ZodObject<{
  title: z.ZodString;
  asset_id: z.ZodOptional<z.ZodNumber>;
  due_date: z.ZodOptional<z.ZodString>;
  priority: z.ZodOptional<z.ZodEnum<{
    NONE: "NONE";
    LOW: "LOW";
    MEDIUM: "MEDIUM";
    HIGH: "HIGH";
  }>>;
  team_ids: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
  user_ids: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
  categories: z.ZodOptional<z.ZodArray<z.ZodString>>;
  start_date: z.ZodOptional<z.ZodString>;
  description: z.ZodOptional<z.ZodString>;
  location_id: z.ZodOptional<z.ZodNumber>;
  procedure_template_id: z.ZodOptional<z.ZodNumber>;
}, z.core.$strip>;
declare const MaintainxCreateWorkOrderOutput: z.ZodObject<{
  id: z.ZodNullable<z.ZodNumber>;
  title: z.ZodOptional<z.ZodNullable<z.ZodString>>;
  dueDate: z.ZodOptional<z.ZodNullable<z.ZodString>>;
  priority: z.ZodOptional<z.ZodNullable<z.ZodString>>;
  startDate: z.ZodOptional<z.ZodNullable<z.ZodString>>;
  description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, z.core.$loose>;
declare const maintainxCreateWorkOrder: AppAction<typeof MaintainxCreateWorkOrderInput, typeof MaintainxCreateWorkOrderOutput, typeof maintainx.credential>;
//#endregion
export { maintainxCreateWorkOrder };
//# sourceMappingURL=create-work-order.d.mts.map