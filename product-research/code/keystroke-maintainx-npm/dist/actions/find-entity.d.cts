import { maintainx } from "../app.cjs";
import { AppAction } from "@keystrokehq/keystroke/app";
import { z } from "zod";

//#region src/actions/find-entity.d.ts
declare const MaintainxFindEntityInput: z.ZodObject<{
  limit: z.ZodOptional<z.ZodNumber>;
  offset: z.ZodOptional<z.ZodNumber>;
  status: z.ZodOptional<z.ZodString>;
  sort_by: z.ZodOptional<z.ZodString>;
  sort_order: z.ZodOptional<z.ZodString>;
  entity_type: z.ZodEnum<{
    workorders: "workorders";
    users: "users";
    locations: "locations";
    assets: "assets";
    teams: "teams";
  }>;
  search_query: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
declare const MaintainxFindEntityOutput: z.ZodObject<{
  results: z.ZodArray<z.ZodObject<{
    id: z.ZodNullable<z.ZodNumber>;
    name: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    type: z.ZodNullable<z.ZodString>;
    status: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    created_at: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    updated_at: z.ZodOptional<z.ZodNullable<z.ZodString>>;
  }, z.core.$loose>>;
  has_more: z.ZodNullable<z.ZodBoolean>;
  total_count: z.ZodNullable<z.ZodNumber>;
}, z.core.$loose>;
declare const maintainxFindEntity: AppAction<typeof MaintainxFindEntityInput, typeof MaintainxFindEntityOutput, typeof maintainx.credential>;
//#endregion
export { maintainxFindEntity };
//# sourceMappingURL=find-entity.d.cts.map