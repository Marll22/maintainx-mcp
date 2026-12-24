import { maintainx } from "../app.mjs";
import { AppAction } from "@keystrokehq/keystroke/app";
import { z } from "zod";

//#region src/actions/create-work-request.d.ts
declare const MaintainxCreateWorkRequestInput: z.ZodObject<{
  title: z.ZodString;
  asset_id: z.ZodOptional<z.ZodNumber>;
  priority: z.ZodOptional<z.ZodEnum<{
    NONE: "NONE";
    LOW: "LOW";
    MEDIUM: "MEDIUM";
    HIGH: "HIGH";
  }>>;
  description: z.ZodOptional<z.ZodString>;
  location_id: z.ZodOptional<z.ZodNumber>;
}, z.core.$strip>;
declare const MaintainxCreateWorkRequestOutput: z.ZodObject<{
  workRequest: z.ZodNullable<z.ZodObject<{
    id: z.ZodNullable<z.ZodNumber>;
    title: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    assetId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    priority: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    createdAt: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    thumbnail: z.ZodOptional<z.ZodNullable<z.ZodObject<{
      id: z.ZodNullable<z.ZodNumber>;
      url: z.ZodNullable<z.ZodString>;
      width: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
      height: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
      fileName: z.ZodNullable<z.ZodString>;
      mimeType: z.ZodNullable<z.ZodString>;
      createdAt: z.ZodNullable<z.ZodString>;
    }, z.core.$loose>>>;
    updatedAt: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    locationId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    attachments: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodObject<{
      id: z.ZodNullable<z.ZodNumber>;
      url: z.ZodNullable<z.ZodString>;
      width: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
      height: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
      fileName: z.ZodNullable<z.ZodString>;
      mimeType: z.ZodNullable<z.ZodString>;
      createdAt: z.ZodNullable<z.ZodString>;
    }, z.core.$loose>>>>;
    description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    extraFields: z.ZodOptional<z.ZodNullable<z.ZodRecord<z.ZodString, z.ZodUnknown>>>;
    workOrderId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    requestStatus: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    approverTeamId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    creatorContactInfo: z.ZodOptional<z.ZodNullable<z.ZodObject<{
      type: z.ZodOptional<z.ZodNullable<z.ZodString>>;
      value: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$loose>>>;
    sendEmailNotification: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
  }, z.core.$loose>>;
}, z.core.$loose>;
declare const maintainxCreateWorkRequest: AppAction<typeof MaintainxCreateWorkRequestInput, typeof MaintainxCreateWorkRequestOutput, typeof maintainx.credential>;
//#endregion
export { maintainxCreateWorkRequest };
//# sourceMappingURL=create-work-request.d.mts.map