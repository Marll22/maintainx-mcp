import "../app.mjs";
import { action } from "../action.mjs";
import { z } from "zod";
const maintainxUpdateWorkOrderStatus = action("MAINTAINX_UPDATE_WORK_ORDER_STATUS", {
	slug: "maintainx-update-work-order-status",
	name: "Update Work Order Status",
	description: "This tool allows users to update the status of a specific work order in MaintainX. It is focused specifically on status updates, making it more streamlined than the comprehensive 'Update Work Order' action which allows updating multiple fields.",
	input: z.object({
		status: z.enum([
			"OPEN",
			"IN_PROGRESS",
			"ON_HOLD",
			"DONE"
		]).describe("The new status for the work order"),
		workorder_id: z.number().int().describe("The ID of the work order to update. Must be a valid integer.")
	}),
	output: z.object({
		id: z.number().int().describe("The ID of the updated work order").nullable(),
		status: z.string().describe("The updated status of the work order").nullable()
	}).passthrough()
});
//#endregion
export { maintainxUpdateWorkOrderStatus };

//# sourceMappingURL=update-work-order-status.mjs.map