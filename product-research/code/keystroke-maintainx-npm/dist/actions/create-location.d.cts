import { maintainx } from "../app.cjs";
import { AppAction } from "@keystrokehq/keystroke/app";
import { z } from "zod";

//#region src/actions/create-location.d.ts
declare const MaintainxCreateLocationInput: z.ZodObject<{
  name: z.ZodString;
  address: z.ZodOptional<z.ZodString>;
  barcode: z.ZodOptional<z.ZodString>;
  parentId: z.ZodOptional<z.ZodNumber>;
  vendorIds: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
  description: z.ZodOptional<z.ZodString>;
  extraFields: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
}, z.core.$strip>;
declare const MaintainxCreateLocationOutput: z.ZodObject<{
  id: z.ZodNullable<z.ZodNumber>;
}, z.core.$loose>;
declare const maintainxCreateLocation: AppAction<typeof MaintainxCreateLocationInput, typeof MaintainxCreateLocationOutput, typeof maintainx.credential>;
//#endregion
export { maintainxCreateLocation };
//# sourceMappingURL=create-location.d.cts.map