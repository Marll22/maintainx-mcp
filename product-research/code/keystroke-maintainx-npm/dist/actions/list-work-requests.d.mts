import { maintainx } from "../app.mjs";
import { AppAction } from "@keystrokehq/keystroke/app";
import { z } from "zod";

//#region src/actions/list-work-requests.d.ts
declare const MaintainxListWorkRequestsInput: z.ZodObject<{
  limit: z.ZodOptional<z.ZodNumber>;
  cursor: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
declare const MaintainxListWorkRequestsOutput: z.ZodObject<{
  nextCursor: z.ZodOptional<z.ZodNullable<z.ZodString>>;
  nextPageUrl: z.ZodOptional<z.ZodNullable<z.ZodString>>;
  workRequests: z.ZodArray<z.ZodObject<{
    id: z.ZodNullable<z.ZodNumber>;
    title: z.ZodNullable<z.ZodString>;
    assetId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    priority: z.ZodNullable<z.ZodString>;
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
    requestStatus: z.ZodNullable<z.ZodString>;
    approverTeamId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    creatorContactInfo: z.ZodOptional<z.ZodNullable<z.ZodObject<{
      type: z.ZodOptional<z.ZodNullable<z.ZodString>>;
      value: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$loose>>>;
    sendEmailNotification: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
  }, z.core.$loose>>;
}, z.core.$loose>;
declare const maintainxListWorkRequests: AppAction<typeof MaintainxListWorkRequestsInput, typeof MaintainxListWorkRequestsOutput, typeof maintainx.credential>;
//#endregion
export { maintainxListWorkRequests };
//# sourceMappingURL=list-work-requests.d.mts.map