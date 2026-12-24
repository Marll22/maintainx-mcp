import { maintainx } from "../app.cjs";
import { AppAction } from "@keystrokehq/keystroke/app";
import { z } from "zod";

//#region src/actions/update-vendors-attachment.d.ts
declare const MaintainxUpdateVendorsAttachmentInput: z.ZodObject<{
  id: z.ZodNumber;
  file: z.ZodObject<{
    name: z.ZodString;
    s3key: z.ZodString;
    mimetype: z.ZodString;
  }, z.core.$strip>;
  filename: z.ZodString;
  skipWebhook: z.ZodOptional<z.ZodBoolean>;
}, z.core.$strip>;
declare const MaintainxUpdateVendorsAttachmentOutput: z.ZodObject<{
  fileKey: z.ZodOptional<z.ZodNullable<z.ZodString>>;
  filename: z.ZodOptional<z.ZodNullable<z.ZodString>>;
  publicUrl: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, z.core.$loose>;
declare const maintainxUpdateVendorsAttachment: AppAction<typeof MaintainxUpdateVendorsAttachmentInput, typeof MaintainxUpdateVendorsAttachmentOutput, typeof maintainx.credential>;
//#endregion
export { maintainxUpdateVendorsAttachment };
//# sourceMappingURL=update-vendors-attachment.d.cts.map