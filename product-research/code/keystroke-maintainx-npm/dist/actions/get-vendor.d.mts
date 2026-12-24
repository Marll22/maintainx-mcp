import { maintainx } from "../app.mjs";
import { AppAction } from "@keystrokehq/keystroke/app";
import { z } from "zod";

//#region src/actions/get-vendor.d.ts
declare const MaintainxGetVendorInput: z.ZodObject<{
  id: z.ZodNumber;
}, z.core.$strip>;
declare const MaintainxGetVendorOutput: z.ZodObject<{
  vendor: z.ZodNullable<z.ZodObject<{
    id: z.ZodNullable<z.ZodNumber>;
    name: z.ZodNullable<z.ZodString>;
    emails: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodString>>>;
    deletedAt: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    thumbnail: z.ZodOptional<z.ZodNullable<z.ZodObject<{
      id: z.ZodNullable<z.ZodNumber>;
      url: z.ZodNullable<z.ZodString>;
      width: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
      height: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
      fileName: z.ZodNullable<z.ZodString>;
      mimeType: z.ZodNullable<z.ZodString>;
      createdAt: z.ZodNullable<z.ZodString>;
    }, z.core.$loose>>>;
    contactIds: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodNumber>>>;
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
    phoneNumbers: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodString>>>;
  }, z.core.$loose>>;
}, z.core.$loose>;
declare const maintainxGetVendor: AppAction<typeof MaintainxGetVendorInput, typeof MaintainxGetVendorOutput, typeof maintainx.credential>;
//#endregion
export { maintainxGetVendor };
//# sourceMappingURL=get-vendor.d.mts.map