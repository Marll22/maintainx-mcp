import { maintainx } from "../app.mjs";
import { AppAction } from "@keystrokehq/keystroke/app";
import { z } from "zod";

//#region src/actions/update-work-request-portal.d.ts
declare const MaintainxUpdateWorkRequestPortalInput: z.ZodObject<{
  id: z.ZodNumber;
  title: z.ZodOptional<z.ZodString>;
  asset_id: z.ZodOptional<z.ZodNumber>;
  email_only: z.ZodOptional<z.ZodBoolean>;
  location_id: z.ZodOptional<z.ZodNumber>;
  skip_webhook: z.ZodOptional<z.ZodBoolean>;
  welcome_text: z.ZodOptional<z.ZodString>;
  contact_information: z.ZodOptional<z.ZodString>;
  description_placeholder: z.ZodOptional<z.ZodString>;
  send_email_notification: z.ZodOptional<z.ZodBoolean>;
}, z.core.$strip>;
declare const MaintainxUpdateWorkRequestPortalOutput: z.ZodObject<{
  workRequestPortal: z.ZodNullable<z.ZodObject<{
    id: z.ZodNullable<z.ZodNumber>;
    title: z.ZodNullable<z.ZodString>;
    assetId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    emailOnly: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
    portalUrl: z.ZodNullable<z.ZodString>;
    locationId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    welcomeText: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    contactInformation: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    sendEmailNotification: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
    descriptionPlaceholder: z.ZodOptional<z.ZodNullable<z.ZodString>>;
  }, z.core.$loose>>;
}, z.core.$loose>;
declare const maintainxUpdateWorkRequestPortal: AppAction<typeof MaintainxUpdateWorkRequestPortalInput, typeof MaintainxUpdateWorkRequestPortalOutput, typeof maintainx.credential>;
//#endregion
export { maintainxUpdateWorkRequestPortal };
//# sourceMappingURL=update-work-request-portal.d.mts.map