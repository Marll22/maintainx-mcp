import "../app.mjs";
import { action } from "../action.mjs";
import { z } from "zod";
const maintainxDeleteCategory = action("MAINTAINX_DELETE_CATEGORY", {
	slug: "maintainx-delete-category",
	name: "Delete Category",
	description: "Tool to delete a category in MaintainX. Use when you need to remove a category from the system. Returns success status upon deletion (HTTP 204).",
	input: z.object({
		id: z.number().int().describe("ID of the category to delete"),
		skipWebhook: z.boolean().describe("Set to true to skip all webhooks upon successful deletion").optional()
	}).describe("Request model for deleting a category."),
	output: z.object({
		message: z.string().describe("Status message describing the result of the deletion").nullable(),
		success: z.boolean().describe("Indicates whether the category was successfully deleted").nullable()
	}).passthrough().describe("Response model for deleting a category.")
});
//#endregion
export { maintainxDeleteCategory };

//# sourceMappingURL=delete-category.mjs.map