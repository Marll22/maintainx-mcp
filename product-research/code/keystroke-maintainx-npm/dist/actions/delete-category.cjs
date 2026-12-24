require("../app.cjs");
const require_action = require("../action.cjs");
let zod = require("zod");
//#region src/actions/delete-category.ts
const MaintainxDeleteCategoryInput = zod.z.object({
	id: zod.z.number().int().describe("ID of the category to delete"),
	skipWebhook: zod.z.boolean().describe("Set to true to skip all webhooks upon successful deletion").optional()
}).describe("Request model for deleting a category.");
const MaintainxDeleteCategoryOutput = zod.z.object({
	message: zod.z.string().describe("Status message describing the result of the deletion").nullable(),
	success: zod.z.boolean().describe("Indicates whether the category was successfully deleted").nullable()
}).passthrough().describe("Response model for deleting a category.");
const maintainxDeleteCategory = require_action.action("MAINTAINX_DELETE_CATEGORY", {
	slug: "maintainx-delete-category",
	name: "Delete Category",
	description: "Tool to delete a category in MaintainX. Use when you need to remove a category from the system. Returns success status upon deletion (HTTP 204).",
	input: MaintainxDeleteCategoryInput,
	output: MaintainxDeleteCategoryOutput
});
//#endregion
exports.maintainxDeleteCategory = maintainxDeleteCategory;

//# sourceMappingURL=delete-category.cjs.map