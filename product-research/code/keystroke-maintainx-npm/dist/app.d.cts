import { KeystrokeApp } from "@keystrokehq/keystroke/app";
import { z } from "zod";

//#region src/app.d.ts
declare const credential: {
  generic_api_key: z.ZodString;
};
declare const maintainx: KeystrokeApp<"maintainx", typeof credential>;
//#endregion
export { maintainx };
//# sourceMappingURL=app.d.cts.map