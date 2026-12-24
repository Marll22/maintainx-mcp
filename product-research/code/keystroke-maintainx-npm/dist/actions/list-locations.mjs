import "../app.mjs";
import { action } from "../action.mjs";
import { z } from "zod";
const maintainxListLocations = action("MAINTAINX_LIST_LOCATIONS", {
	slug: "maintainx-list-locations",
	name: "List Locations",
	description: "This tool retrieves a list of all available locations in the organization's MaintainX account. The locations can be physical places where assets are located, work is performed, or maintenance is needed.",
	input: z.object({
		limit: z.number().int().default(100).describe("Max number of Locations returned (1-200)").optional(),
		cursor: z.string().describe("Last pagination reference").optional()
	}).describe("Request model for listing locations."),
	output: z.object({
		locations: z.array(z.record(z.string(), z.unknown())).describe("List of locations"),
		nextCursor: z.string().describe("Cursor for pagination").nullable().optional(),
		nextPageUrl: z.string().describe("URL for next page").nullable().optional()
	}).passthrough().describe("Response model for listing locations.")
});
//#endregion
export { maintainxListLocations };

//# sourceMappingURL=list-locations.mjs.map