import { maintainx } from "../app.mjs";
import { AppAction } from "@keystrokehq/keystroke/app";
import { z } from "zod";

//#region src/actions/list-work-orders.d.ts
declare const MaintainxListWorkOrdersInput: z.ZodObject<{
  sort: z.ZodOptional<z.ZodString>;
  limit: z.ZodOptional<z.ZodNumber>;
  parts: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
  teams: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
  title: z.ZodOptional<z.ZodString>;
  assets: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
  cursor: z.ZodOptional<z.ZodString>;
  expand: z.ZodOptional<z.ZodArray<z.ZodString>>;
  vendors: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
  statuses: z.ZodOptional<z.ZodArray<z.ZodString>>;
  assignees: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
  locations: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
  not_parts: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
  categories: z.ZodOptional<z.ZodArray<z.ZodString>>;
  not_assets: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
  priorities: z.ZodOptional<z.ZodArray<z.ZodString>>;
  not_vendors: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
  not_locations: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
  show_upcoming: z.ZodOptional<z.ZodBoolean>;
  not_categories: z.ZodOptional<z.ZodArray<z.ZodString>>;
}, z.core.$strip>;
declare const MaintainxListWorkOrdersOutput: z.ZodObject<{
  nextCursor: z.ZodOptional<z.ZodNullable<z.ZodString>>;
  workOrders: z.ZodArray<z.ZodObject<{
    id: z.ZodNullable<z.ZodNumber>;
    title: z.ZodNullable<z.ZodString>;
    status: z.ZodNullable<z.ZodString>;
    assetId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    dueDate: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    teamIds: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodNumber>>>;
    priority: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    startDate: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    vendorIds: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodNumber>>>;
    categories: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodString>>>;
    locationId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    assigneeIds: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodNumber>>>;
    description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    sequentialId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
  }, z.core.$loose>>;
  nextPageUrl: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, z.core.$loose>;
declare const maintainxListWorkOrders: AppAction<typeof MaintainxListWorkOrdersInput, typeof MaintainxListWorkOrdersOutput, typeof maintainx.credential>;
//#endregion
export { maintainxListWorkOrders };
//# sourceMappingURL=list-work-orders.d.mts.map