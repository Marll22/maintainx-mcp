import { maintainx } from "../app.cjs";
import { AppAction } from "@keystrokehq/keystroke/app";
import { z } from "zod";

//#region src/actions/create-work-order-comment.d.ts
declare const MaintainxCreateWorkOrderCommentInput: z.ZodObject<{
  content: z.ZodString;
  work_order_id: z.ZodNumber;
}, z.core.$strip>;
declare const MaintainxCreateWorkOrderCommentOutput: z.ZodObject<{
  id: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
  content: z.ZodOptional<z.ZodNullable<z.ZodString>>;
  createdAt: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, z.core.$loose>;
declare const maintainxCreateWorkOrderComment: AppAction<typeof MaintainxCreateWorkOrderCommentInput, typeof MaintainxCreateWorkOrderCommentOutput, typeof maintainx.credential>;
//#endregion
export { maintainxCreateWorkOrderComment };
//# sourceMappingURL=create-work-order-comment.d.cts.map