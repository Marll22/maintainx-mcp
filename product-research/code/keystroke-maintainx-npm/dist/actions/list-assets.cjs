require("../app.cjs");
const require_action = require("../action.cjs");
let zod = require("zod");
//#region src/actions/list-assets.ts
const MaintainxListAssetsInput = zod.z.object({
	limit: zod.z.number().int().default(100).describe("Max number of Assets returned (1-200)").optional(),
	cursor: zod.z.string().describe("Last pagination reference").optional(),
	expand: zod.z.array(zod.z.string()).describe("Fields to expand in the response").optional(),
	location_id: zod.z.number().int().describe("Will only show assets that are related to the location").optional(),
	custom_field_name: zod.z.array(zod.z.string()).describe("Filter assets by custom field value").optional()
}).describe("Request model for listing assets.");
const MaintainxListAssetsOutput = zod.z.object({
	assets: zod.z.array(zod.z.record(zod.z.string(), zod.z.unknown())).describe("List of assets"),
	nextCursor: zod.z.string().describe("Cursor for pagination").nullable().optional(),
	nextPageUrl: zod.z.string().describe("URL for next page").nullable().optional()
}).passthrough().describe("Response model for listing assets.");
const maintainxListAssets = require_action.action("MAINTAINX_LIST_ASSETS", {
	slug: "maintainx-list-assets",
	name: "List Assets",
	description: "This tool allows users to retrieve a list of all assets in their organization.",
	input: MaintainxListAssetsInput,
	output: MaintainxListAssetsOutput
});
//#endregion
exports.maintainxListAssets = maintainxListAssets;

//# sourceMappingURL=list-assets.cjs.map