import "../app.mjs";
import { action } from "../action.mjs";
import { z } from "zod";
//#region src/actions/list-work-orders.ts
const MaintainxListWorkOrdersInput = z.object({
	sort: z.string().describe("Sort attribute").optional(),
	limit: z.number().int().describe("Max number of Work Orders returned (1-200)").optional(),
	parts: z.array(z.number().int()).describe("Filter by part IDs").optional(),
	teams: z.array(z.number().int()).describe("Filter by team IDs").optional(),
	title: z.string().describe("Filter work orders by title").optional(),
	assets: z.array(z.number().int()).describe("Filter by asset IDs").optional(),
	cursor: z.string().describe("Last pagination reference").optional(),
	expand: z.array(z.string()).describe("Expand specific fields in response").optional(),
	vendors: z.array(z.number().int()).describe("Filter by vendor IDs").optional(),
	statuses: z.array(z.string()).describe("Filter by statuses").optional(),
	assignees: z.array(z.number().int()).describe("Filter by assignee IDs").optional(),
	locations: z.array(z.number().int()).describe("Filter by location IDs").optional(),
	not_parts: z.array(z.number().int()).describe("Exclude work orders with specified parts").optional(),
	categories: z.array(z.string()).describe("Filter by categories").optional(),
	not_assets: z.array(z.number().int()).describe("Exclude work orders with specified assets").optional(),
	priorities: z.array(z.string()).describe("Filter by priorities").optional(),
	not_vendors: z.array(z.number().int()).describe("Exclude work orders with specified vendors").optional(),
	not_locations: z.array(z.number().int()).describe("Exclude work orders with specified locations").optional(),
	show_upcoming: z.boolean().describe("Include work orders with future start date").optional(),
	not_categories: z.array(z.string()).describe("Exclude work orders with specified categories").optional()
}).describe("Request model for listing work orders.");
const MaintainxListWorkOrders_WorkOrderResponseSchema = z.object({
	id: z.number().int().describe("Work order ID").nullable(),
	title: z.string().describe("Work order title").nullable(),
	status: z.string().describe("Work order status").nullable(),
	assetId: z.number().int().describe("Asset ID").nullable().optional(),
	dueDate: z.string().describe("Due date of the work order").nullable().optional(),
	teamIds: z.array(z.number().int()).describe("Team IDs").nullable().optional(),
	priority: z.string().describe("Work order priority").nullable().optional(),
	startDate: z.string().describe("Start date of the work order").nullable().optional(),
	vendorIds: z.array(z.number().int()).describe("Vendor IDs").nullable().optional(),
	categories: z.array(z.string()).describe("Work order categories").nullable().optional(),
	locationId: z.number().int().describe("Location ID").nullable().optional(),
	assigneeIds: z.array(z.number().int()).describe("Assigned user IDs").nullable().optional(),
	description: z.string().describe("Work order description").nullable().optional(),
	sequentialId: z.number().int().describe("Sequential ID of the work order").nullable().optional()
}).passthrough().describe("Model for a single work order in the response.");
const maintainxListWorkOrders = action("MAINTAINX_LIST_WORK_ORDERS", {
	slug: "maintainx-list-work-orders",
	name: "List Work Orders",
	description: "Action to list work orders from MaintainX.",
	input: MaintainxListWorkOrdersInput,
	output: z.object({
		nextCursor: z.string().describe("Cursor for next page").nullable().optional(),
		workOrders: z.array(MaintainxListWorkOrders_WorkOrderResponseSchema).describe("List of work orders"),
		nextPageUrl: z.string().describe("URL for next page").nullable().optional()
	}).passthrough().describe("Response model for list work orders endpoint.")
});
//#endregion
export { maintainxListWorkOrders };

//# sourceMappingURL=list-work-orders.mjs.map