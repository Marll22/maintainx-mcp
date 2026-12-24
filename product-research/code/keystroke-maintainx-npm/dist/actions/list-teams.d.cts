import { maintainx } from "../app.cjs";
import { AppAction } from "@keystrokehq/keystroke/app";
import { z } from "zod";

//#region src/actions/list-teams.d.ts
declare const MaintainxListTeamsInput: z.ZodObject<{}, z.core.$strip>;
declare const MaintainxListTeamsOutput: z.ZodObject<{
  teams: z.ZodArray<z.ZodObject<{
    id: z.ZodNullable<z.ZodNumber>;
    name: z.ZodNullable<z.ZodString>;
  }, z.core.$loose>>;
}, z.core.$loose>;
declare const maintainxListTeams: AppAction<typeof MaintainxListTeamsInput, typeof MaintainxListTeamsOutput, typeof maintainx.credential>;
//#endregion
export { maintainxListTeams };
//# sourceMappingURL=list-teams.d.cts.map