import "../app.mjs";
import { action } from "../action.mjs";
import { z } from "zod";
const maintainxListAssets = action("MAINTAINX_LIST_ASSETS", {
	slug: "maintainx-list-assets",
	name: "List Assets",
	description: "This tool allows users to retrieve a list of all assets in their organization.",
	input: z.object({
		limit: z.number().int().default(100).describe("Max number of Assets returned (1-200)").optional(),
		cursor: z.string().describe("Last pagination reference").optional(),
		expand: z.array(z.string()).describe("Fields to expand in the response").optional(),
		location_id: z.number().int().describe("Will only show assets that are related to the location").optional(),
		custom_field_name: z.array(z.string()).describe("Filter assets by custom field value").optional()
	}).describe("Request model for listing assets."),
	output: z.object({
		assets: z.array(z.record(z.string(), z.unknown())).describe("List of assets"),
		nextCursor: z.string().describe("Cursor for pagination").nullable().optional(),
		nextPageUrl: z.string().describe("URL for next page").nullable().optional()
	}).passthrough().describe("Response model for listing assets.")
});
//#endregion
export { maintainxListAssets };

//# sourceMappingURL=list-assets.mjs.map