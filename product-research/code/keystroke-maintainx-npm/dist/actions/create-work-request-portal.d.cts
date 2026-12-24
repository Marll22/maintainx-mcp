import { maintainx } from "../app.cjs";
import { AppAction } from "@keystrokehq/keystroke/app";
import { z } from "zod";

//#region src/actions/create-work-request-portal.d.ts
declare const MaintainxCreateWorkRequestPortalInput: z.ZodObject<{
  title: z.ZodString;
  asset_id: z.ZodOptional<z.ZodNumber>;
  email_only: z.ZodOptional<z.ZodBoolean>;
  location_id: z.ZodOptional<z.ZodNumber>;
  welcome_text: z.ZodOptional<z.ZodString>;
  contact_information: z.ZodOptional<z.ZodString>;
  description_placeholder: z.ZodOptional<z.ZodString>;
  send_email_notification: z.ZodOptional<z.ZodBoolean>;
}, z.core.$strip>;
declare const MaintainxCreateWorkRequestPortalOutput: z.ZodObject<{
  id: z.ZodNullable<z.ZodNumber>;
}, z.core.$loose>;
declare const maintainxCreateWorkRequestPortal: AppAction<typeof MaintainxCreateWorkRequestPortalInput, typeof MaintainxCreateWorkRequestPortalOutput, typeof maintainx.credential>;
//#endregion
export { maintainxCreateWorkRequestPortal };
//# sourceMappingURL=create-work-request-portal.d.cts.map