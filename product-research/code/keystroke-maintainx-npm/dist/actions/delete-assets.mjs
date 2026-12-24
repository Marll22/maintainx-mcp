import "../app.mjs";
import { action } from "../action.mjs";
import { z } from "zod";
const maintainxDeleteAssets = action("MAINTAINX_DELETE_ASSETS", {
	slug: "maintainx-delete-assets",
	name: "Delete Assets",
	description: "Tool to delete an asset from MaintainX by its ID. Use when you need to permanently remove an asset from the system. Returns a success confirmation upon successful deletion (HTTP 204).",
	input: z.object({
		id: z.number().int().describe("ID of the asset to delete. Must be a valid integer."),
		skipWebhook: z.boolean().describe("Set to true to skip all webhooks upon successful deletion of the asset. Learn more about webhooks in the MaintainX API documentation.").optional()
	}).describe("Request model for deleting an asset."),
	output: z.object({
		message: z.string().describe("Status message describing the result of the deletion operation").nullable(),
		success: z.boolean().describe("Indicates whether the asset was successfully deleted").nullable()
	}).passthrough().describe("Response model for deleting an asset.")
});
//#endregion
export { maintainxDeleteAssets };

//# sourceMappingURL=delete-assets.mjs.map