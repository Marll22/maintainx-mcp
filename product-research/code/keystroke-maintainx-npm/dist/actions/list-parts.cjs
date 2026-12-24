require("../app.cjs");
const require_action = require("../action.cjs");
let zod = require("zod");
//#region src/actions/list-parts.ts
const MaintainxListPartsInput = zod.z.object({
	limit: zod.z.number().int().describe("Max number of parts returned").optional(),
	cursor: zod.z.string().describe("Last pagination reference").optional(),
	locationId: zod.z.number().int().describe("Filter by location ID").optional()
}).describe("Request model for listing parts.");
const MaintainxListPartsOutput = zod.z.object({
	parts: zod.z.array(zod.z.record(zod.z.string(), zod.z.unknown())).describe("List of parts"),
	nextCursor: zod.z.string().describe("Cursor for pagination").nullable().optional(),
	nextPageUrl: zod.z.string().describe("URL for next page").nullable().optional()
}).passthrough().describe("Response model for listing parts.");
const maintainxListParts = require_action.action("MAINTAINX_LIST_PARTS", {
	slug: "maintainx-list-parts",
	name: "List Parts",
	description: "Tool to list parts/inventory items with pagination and filtering. Use when you need to retrieve available parts from the organization's inventory.",
	input: MaintainxListPartsInput,
	output: MaintainxListPartsOutput
});
//#endregion
exports.maintainxListParts = maintainxListParts;

//# sourceMappingURL=list-parts.cjs.map