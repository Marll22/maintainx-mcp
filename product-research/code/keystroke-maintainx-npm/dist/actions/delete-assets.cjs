require("../app.cjs");
const require_action = require("../action.cjs");
let zod = require("zod");
//#region src/actions/delete-assets.ts
const MaintainxDeleteAssetsInput = zod.z.object({
	id: zod.z.number().int().describe("ID of the asset to delete. Must be a valid integer."),
	skipWebhook: zod.z.boolean().describe("Set to true to skip all webhooks upon successful deletion of the asset. Learn more about webhooks in the MaintainX API documentation.").optional()
}).describe("Request model for deleting an asset.");
const MaintainxDeleteAssetsOutput = zod.z.object({
	message: zod.z.string().describe("Status message describing the result of the deletion operation").nullable(),
	success: zod.z.boolean().describe("Indicates whether the asset was successfully deleted").nullable()
}).passthrough().describe("Response model for deleting an asset.");
const maintainxDeleteAssets = require_action.action("MAINTAINX_DELETE_ASSETS", {
	slug: "maintainx-delete-assets",
	name: "Delete Assets",
	description: "Tool to delete an asset from MaintainX by its ID. Use when you need to permanently remove an asset from the system. Returns a success confirmation upon successful deletion (HTTP 204).",
	input: MaintainxDeleteAssetsInput,
	output: MaintainxDeleteAssetsOutput
});
//#endregion
exports.maintainxDeleteAssets = maintainxDeleteAssets;

//# sourceMappingURL=delete-assets.cjs.map