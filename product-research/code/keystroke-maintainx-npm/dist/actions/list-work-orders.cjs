require("../app.cjs");
const require_action = require("../action.cjs");
let zod = require("zod");
//#region src/actions/list-work-orders.ts
const MaintainxListWorkOrdersInput = zod.z.object({
	sort: zod.z.string().describe("Sort attribute").optional(),
	limit: zod.z.number().int().describe("Max number of Work Orders returned (1-200)").optional(),
	parts: zod.z.array(zod.z.number().int()).describe("Filter by part IDs").optional(),
	teams: zod.z.array(zod.z.number().int()).describe("Filter by team IDs").optional(),
	title: zod.z.string().describe("Filter work orders by title").optional(),
	assets: zod.z.array(zod.z.number().int()).describe("Filter by asset IDs").optional(),
	cursor: zod.z.string().describe("Last pagination reference").optional(),
	expand: zod.z.array(zod.z.string()).describe("Expand specific fields in response").optional(),
	vendors: zod.z.array(zod.z.number().int()).describe("Filter by vendor IDs").optional(),
	statuses: zod.z.array(zod.z.string()).describe("Filter by statuses").optional(),
	assignees: zod.z.array(zod.z.number().int()).describe("Filter by assignee IDs").optional(),
	locations: zod.z.array(zod.z.number().int()).describe("Filter by location IDs").optional(),
	not_parts: zod.z.array(zod.z.number().int()).describe("Exclude work orders with specified parts").optional(),
	categories: zod.z.array(zod.z.string()).describe("Filter by categories").optional(),
	not_assets: zod.z.array(zod.z.number().int()).describe("Exclude work orders with specified assets").optional(),
	priorities: zod.z.array(zod.z.string()).describe("Filter by priorities").optional(),
	not_vendors: zod.z.array(zod.z.number().int()).describe("Exclude work orders with specified vendors").optional(),
	not_locations: zod.z.array(zod.z.number().int()).describe("Exclude work orders with specified locations").optional(),
	show_upcoming: zod.z.boolean().describe("Include work orders with future start date").optional(),
	not_categories: zod.z.array(zod.z.string()).describe("Exclude work orders with specified categories").optional()
}).describe("Request model for listing work orders.");
const MaintainxListWorkOrders_WorkOrderResponseSchema = zod.z.object({
	id: zod.z.number().int().describe("Work order ID").nullable(),
	title: zod.z.string().describe("Work order title").nullable(),
	status: zod.z.string().describe("Work order status").nullable(),
	assetId: zod.z.number().int().describe("Asset ID").nullable().optional(),
	dueDate: zod.z.string().describe("Due date of the work order").nullable().optional(),
	teamIds: zod.z.array(zod.z.number().int()).describe("Team IDs").nullable().optional(),
	priority: zod.z.string().describe("Work order priority").nullable().optional(),
	startDate: zod.z.string().describe("Start date of the work order").nullable().optional(),
	vendorIds: zod.z.array(zod.z.number().int()).describe("Vendor IDs").nullable().optional(),
	categories: zod.z.array(zod.z.string()).describe("Work order categories").nullable().optional(),
	locationId: zod.z.number().int().describe("Location ID").nullable().optional(),
	assigneeIds: zod.z.array(zod.z.number().int()).describe("Assigned user IDs").nullable().optional(),
	description: zod.z.string().describe("Work order description").nullable().optional(),
	sequentialId: zod.z.number().int().describe("Sequential ID of the work order").nullable().optional()
}).passthrough().describe("Model for a single work order in the response.");
const MaintainxListWorkOrdersOutput = zod.z.object({
	nextCursor: zod.z.string().describe("Cursor for next page").nullable().optional(),
	workOrders: zod.z.array(MaintainxListWorkOrders_WorkOrderResponseSchema).describe("List of work orders"),
	nextPageUrl: zod.z.string().describe("URL for next page").nullable().optional()
}).passthrough().describe("Response model for list work orders endpoint.");
const maintainxListWorkOrders = require_action.action("MAINTAINX_LIST_WORK_ORDERS", {
	slug: "maintainx-list-work-orders",
	name: "List Work Orders",
	description: "Action to list work orders from MaintainX.",
	input: MaintainxListWorkOrdersInput,
	output: MaintainxListWorkOrdersOutput
});
//#endregion
exports.maintainxListWorkOrders = maintainxListWorkOrders;

//# sourceMappingURL=list-work-orders.cjs.map