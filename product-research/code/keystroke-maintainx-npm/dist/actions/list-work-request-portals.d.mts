import { maintainx } from "../app.mjs";
import { AppAction } from "@keystrokehq/keystroke/app";
import { z } from "zod";

//#region src/actions/list-work-request-portals.d.ts
declare const MaintainxListWorkRequestPortalsInput: z.ZodObject<{
  limit: z.ZodOptional<z.ZodDefault<z.ZodNumber>>;
  cursor: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
declare const MaintainxListWorkRequestPortalsOutput: z.ZodObject<{
  nextCursor: z.ZodOptional<z.ZodNullable<z.ZodString>>;
  nextPageUrl: z.ZodOptional<z.ZodNullable<z.ZodString>>;
  workRequestPortals: z.ZodArray<z.ZodObject<{
    id: z.ZodNullable<z.ZodNumber>;
    title: z.ZodNullable<z.ZodString>;
    assetId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    emailOnly: z.ZodNullable<z.ZodBoolean>;
    portalUrl: z.ZodNullable<z.ZodString>;
    locationId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    welcomeText: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    contactInformation: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    sendEmailNotification: z.ZodNullable<z.ZodBoolean>;
    descriptionPlaceholder: z.ZodOptional<z.ZodNullable<z.ZodString>>;
  }, z.core.$loose>>;
}, z.core.$loose>;
declare const maintainxListWorkRequestPortals: AppAction<typeof MaintainxListWorkRequestPortalsInput, typeof MaintainxListWorkRequestPortalsOutput, typeof maintainx.credential>;
//#endregion
export { maintainxListWorkRequestPortals };
//# sourceMappingURL=list-work-request-portals.d.mts.map