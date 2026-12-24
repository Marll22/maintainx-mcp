import { maintainx } from "../app.mjs";
import { AppAction } from "@keystrokehq/keystroke/app";
import { z } from "zod";

//#region src/actions/get-location.d.ts
declare const MaintainxGetLocationInput: z.ZodObject<{
  id: z.ZodNumber;
}, z.core.$strip>;
declare const MaintainxGetLocationOutput: z.ZodObject<{
  location: z.ZodNullable<z.ZodObject<{
    id: z.ZodNullable<z.ZodNumber>;
    name: z.ZodNullable<z.ZodString>;
    address: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    barcode: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    teamIds: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodNumber>>>;
    parentId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    createdAt: z.ZodOptional<z.ZodNullable<z.ZodString>>;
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
    updatedAt: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    vendorIds: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodNumber>>>;
    attachments: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodObject<{
      id: z.ZodNullable<z.ZodNumber>;
      url: z.ZodNullable<z.ZodString>;
      width: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
      height: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
      fileName: z.ZodNullable<z.ZodString>;
      mimeType: z.ZodNullable<z.ZodString>;
      createdAt: z.ZodNullable<z.ZodString>;
    }, z.core.$loose>>>>;
    childrenIds: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodNumber>>>;
    description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    extraFields: z.ZodOptional<z.ZodNullable<z.ZodRecord<z.ZodString, z.ZodUnknown>>>;
  }, z.core.$loose>>;
}, z.core.$loose>;
declare const maintainxGetLocation: AppAction<typeof MaintainxGetLocationInput, typeof MaintainxGetLocationOutput, typeof maintainx.credential>;
//#endregion
export { maintainxGetLocation };
//# sourceMappingURL=get-location.d.mts.map