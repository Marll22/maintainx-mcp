import { maintainx } from "../app.mjs";
import { AppAction } from "@keystrokehq/keystroke/app";
import { z } from "zod";

//#region src/actions/update-work-order-status.d.ts
declare const MaintainxUpdateWorkOrderStatusInput: z.ZodObject<{
  status: z.ZodEnum<{
    OPEN: "OPEN";
    IN_PROGRESS: "IN_PROGRESS";
    ON_HOLD: "ON_HOLD";
    DONE: "DONE";
  }>;
  workorder_id: z.ZodNumber;
}, z.core.$strip>;
declare const MaintainxUpdateWorkOrderStatusOutput: z.ZodObject<{
  id: z.ZodNullable<z.ZodNumber>;
  status: z.ZodNullable<z.ZodString>;
}, z.core.$loose>;
declare const maintainxUpdateWorkOrderStatus: AppAction<typeof MaintainxUpdateWorkOrderStatusInput, typeof MaintainxUpdateWorkOrderStatusOutput, typeof maintainx.credential>;
//#endregion
export { maintainxUpdateWorkOrderStatus };
//# sourceMappingURL=update-work-order-status.d.mts.map