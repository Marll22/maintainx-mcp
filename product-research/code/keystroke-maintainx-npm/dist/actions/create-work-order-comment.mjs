import "../app.mjs";
import { action } from "../action.mjs";
import { z } from "zod";
const maintainxCreateWorkOrderComment = action("MAINTAINX_CREATE_WORK_ORDER_COMMENT", {
	slug: "maintainx-create-work-order-comment",
	name: "Create Work Order Comment",
	description: "This tool creates a new comment on an existing work order in MaintainX. It allows users to add comments for documentation, updates, or communication purposes within a specific work order. It requires a workOrderId and the text content of the comment to create a new comment on the work order, providing capabilities to update maintenance work order records.",
	input: z.object({
		content: z.string().describe("The text content of the comment"),
		work_order_id: z.number().int().describe("The ID of the work order to add the comment to")
	}),
	output: z.object({
		id: z.number().int().describe("The ID of the created comment").nullable().optional(),
		content: z.string().describe("The content of the created comment").nullable().optional(),
		createdAt: z.string().describe("The timestamp when the comment was created").nullable().optional()
	}).passthrough()
});
//#endregion
export { maintainxCreateWorkOrderComment };

//# sourceMappingURL=create-work-order-comment.mjs.map