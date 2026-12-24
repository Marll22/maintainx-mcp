import { maintainx } from "../app.cjs";
import { AppAction } from "@keystrokehq/keystroke/app";
import { z } from "zod";

//#region src/actions/get-workorders-costs.d.ts
declare const MaintainxGetWorkordersCostsInput: z.ZodObject<{
  id: z.ZodNumber;
}, z.core.$strip>;
declare const MaintainxGetWorkordersCostsOutput: z.ZodObject<{
  costs: z.ZodNullable<z.ZodObject<{
    rows: z.ZodArray<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
    total: z.ZodNullable<z.ZodNumber>;
  }, z.core.$loose>>;
}, z.core.$loose>;
declare const maintainxGetWorkordersCosts: AppAction<typeof MaintainxGetWorkordersCostsInput, typeof MaintainxGetWorkordersCostsOutput, typeof maintainx.credential>;
//#endregion
export { maintainxGetWorkordersCosts };
//# sourceMappingURL=get-workorders-costs.d.cts.map