require("../app.cjs");
const require_action = require("../action.cjs");
let zod = require("zod");
//#region src/actions/update-work-order-status.ts
const MaintainxUpdateWorkOrderStatusInput = zod.z.object({
	status: zod.z.enum([
		"OPEN",
		"IN_PROGRESS",
		"ON_HOLD",
		"DONE"
	]).describe("The new status for the work order"),
	workorder_id: zod.z.number().int().describe("The ID of the work order to update. Must be a valid integer.")
});
const MaintainxUpdateWorkOrderStatusOutput = zod.z.object({
	id: zod.z.number().int().describe("The ID of the updated work order").nullable(),
	status: zod.z.string().describe("The updated status of the work order").nullable()
}).passthrough();
const maintainxUpdateWorkOrderStatus = require_action.action("MAINTAINX_UPDATE_WORK_ORDER_STATUS", {
	slug: "maintainx-update-work-order-status",
	name: "Update Work Order Status",
	description: "This tool allows users to update the status of a specific work order in MaintainX. It is focused specifically on status updates, making it more streamlined than the comprehensive 'Update Work Order' action which allows updating multiple fields.",
	input: MaintainxUpdateWorkOrderStatusInput,
	output: MaintainxUpdateWorkOrderStatusOutput
});
//#endregion
exports.maintainxUpdateWorkOrderStatus = maintainxUpdateWorkOrderStatus;

//# sourceMappingURL=update-work-order-status.cjs.map