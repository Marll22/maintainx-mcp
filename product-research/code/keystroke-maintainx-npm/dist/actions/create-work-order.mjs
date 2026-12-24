import "../app.mjs";
import { action } from "../action.mjs";
import { z } from "zod";
const maintainxCreateWorkOrder = action("MAINTAINX_CREATE_WORK_ORDER", {
	slug: "maintainx-create-work-order",
	name: "Create Work Order",
	description: "This tool creates a new work order in MaintainX. It uses the POST /api/v1/workorders endpoint. The tool requires a 'title' for the work order and offers several optional parameters including description, priority, dueDate, startDate, userIds, teamIds, procedureTemplateId, locationId, assetId, and categories.",
	input: z.object({
		title: z.string().describe("The title of the work order"),
		asset_id: z.number().int().describe("ID of the asset associated with the work order").optional(),
		due_date: z.string().describe("Due date for the work order in ISO 8601 format (e.g., 2024-03-15T14:30:00Z)").optional(),
		priority: z.enum([
			"NONE",
			"LOW",
			"MEDIUM",
			"HIGH"
		]).describe("Priority level of the work order (NONE, LOW, MEDIUM, HIGH)").optional(),
		team_ids: z.array(z.number().int()).describe("List of team IDs to assign to the work order").optional(),
		user_ids: z.array(z.number().int()).describe("List of user IDs to assign to the work order").optional(),
		categories: z.array(z.string()).describe("List of categories for the work order").optional(),
		start_date: z.string().describe("Start date for the work order in ISO 8601 format (e.g., 2024-03-15T14:30:00Z)").optional(),
		description: z.string().describe("Detailed description of the work order").optional(),
		location_id: z.number().int().describe("ID of the location where the work is to be performed").optional(),
		procedure_template_id: z.number().int().describe("ID of an existing procedure template to attach to the work order. The template must exist and be accessible in the MaintainX account.").optional()
	}),
	output: z.object({
		id: z.number().int().describe("The ID of the created work order").nullable(),
		title: z.string().describe("The title of the work order").nullable().optional(),
		dueDate: z.string().describe("The due date of the work order").nullable().optional(),
		priority: z.string().describe("The priority of the work order").nullable().optional(),
		startDate: z.string().describe("The start date of the work order").nullable().optional(),
		description: z.string().describe("The description of the work order").nullable().optional()
	}).passthrough()
});
//#endregion
export { maintainxCreateWorkOrder };

//# sourceMappingURL=create-work-order.mjs.map