import "../app.mjs";
import { action } from "../action.mjs";
import { z } from "zod";
const maintainxListParts = action("MAINTAINX_LIST_PARTS", {
	slug: "maintainx-list-parts",
	name: "List Parts",
	description: "Tool to list parts/inventory items with pagination and filtering. Use when you need to retrieve available parts from the organization's inventory.",
	input: z.object({
		limit: z.number().int().describe("Max number of parts returned").optional(),
		cursor: z.string().describe("Last pagination reference").optional(),
		locationId: z.number().int().describe("Filter by location ID").optional()
	}).describe("Request model for listing parts."),
	output: z.object({
		parts: z.array(z.record(z.string(), z.unknown())).describe("List of parts"),
		nextCursor: z.string().describe("Cursor for pagination").nullable().optional(),
		nextPageUrl: z.string().describe("URL for next page").nullable().optional()
	}).passthrough().describe("Response model for listing parts.")
});
//#endregion
export { maintainxListParts };

//# sourceMappingURL=list-parts.mjs.map