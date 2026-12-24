import "../app.mjs";
import { action } from "../action.mjs";
import { z } from "zod";
//#region src/actions/update-work-order.ts
const MaintainxUpdateWorkOrderInput = z.object({
	title: z.string().describe("New title for the work order. At least one of title, description, or priority must be provided.").optional(),
	priority: z.string().describe("New priority level for the work order. Must be one of: LOW, MEDIUM, HIGH. At least one of title, description, or priority must be provided.").optional(),
	description: z.string().describe("New description for the work order. At least one of title, description, or priority must be provided.").optional(),
	workorder_id: z.string().describe("The ID of the work order to update")
});
const MaintainxUpdateWorkOrder_WorkOrderSchema = z.object({
	id: z.number().int().describe("The ID of the updated work order").nullable(),
	title: z.string().describe("The title of the work order").nullable(),
	status: z.string().describe("The status of the work order").nullable(),
	priority: z.string().describe("The priority level of the work order").nullable(),
	description: z.string().describe("The description of the work order").nullable().optional()
}).passthrough();
const maintainxUpdateWorkOrder = action("MAINTAINX_UPDATE_WORK_ORDER", {
	slug: "maintainx-update-work-order",
	name: "Update Work Order",
	description: "This tool allows users to update an existing work order in MaintainX by modifying specific attributes without affecting other unchanged fields. It requires the workorder_id and at least one of the optional parameters (title, description, or priority) to perform the update.",
	input: MaintainxUpdateWorkOrderInput,
	output: z.object({ workOrder: MaintainxUpdateWorkOrder_WorkOrderSchema.nullable() }).passthrough()
});
//#endregion
export { maintainxUpdateWorkOrder };

//# sourceMappingURL=update-work-order.mjs.map