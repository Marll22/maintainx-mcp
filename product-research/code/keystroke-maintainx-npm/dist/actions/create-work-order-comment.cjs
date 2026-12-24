require("../app.cjs");
const require_action = require("../action.cjs");
let zod = require("zod");
//#region src/actions/create-work-order-comment.ts
const MaintainxCreateWorkOrderCommentInput = zod.z.object({
	content: zod.z.string().describe("The text content of the comment"),
	work_order_id: zod.z.number().int().describe("The ID of the work order to add the comment to")
});
const MaintainxCreateWorkOrderCommentOutput = zod.z.object({
	id: zod.z.number().int().describe("The ID of the created comment").nullable().optional(),
	content: zod.z.string().describe("The content of the created comment").nullable().optional(),
	createdAt: zod.z.string().describe("The timestamp when the comment was created").nullable().optional()
}).passthrough();
const maintainxCreateWorkOrderComment = require_action.action("MAINTAINX_CREATE_WORK_ORDER_COMMENT", {
	slug: "maintainx-create-work-order-comment",
	name: "Create Work Order Comment",
	description: "This tool creates a new comment on an existing work order in MaintainX. It allows users to add comments for documentation, updates, or communication purposes within a specific work order. It requires a workOrderId and the text content of the comment to create a new comment on the work order, providing capabilities to update maintenance work order records.",
	input: MaintainxCreateWorkOrderCommentInput,
	output: MaintainxCreateWorkOrderCommentOutput
});
//#endregion
exports.maintainxCreateWorkOrderComment = maintainxCreateWorkOrderComment;

//# sourceMappingURL=create-work-order-comment.cjs.map