require("../app.cjs");
const require_action = require("../action.cjs");
let zod = require("zod");
//#region src/actions/list-locations.ts
const MaintainxListLocationsInput = zod.z.object({
	limit: zod.z.number().int().default(100).describe("Max number of Locations returned (1-200)").optional(),
	cursor: zod.z.string().describe("Last pagination reference").optional()
}).describe("Request model for listing locations.");
const MaintainxListLocationsOutput = zod.z.object({
	locations: zod.z.array(zod.z.record(zod.z.string(), zod.z.unknown())).describe("List of locations"),
	nextCursor: zod.z.string().describe("Cursor for pagination").nullable().optional(),
	nextPageUrl: zod.z.string().describe("URL for next page").nullable().optional()
}).passthrough().describe("Response model for listing locations.");
const maintainxListLocations = require_action.action("MAINTAINX_LIST_LOCATIONS", {
	slug: "maintainx-list-locations",
	name: "List Locations",
	description: "This tool retrieves a list of all available locations in the organization's MaintainX account. The locations can be physical places where assets are located, work is performed, or maintenance is needed.",
	input: MaintainxListLocationsInput,
	output: MaintainxListLocationsOutput
});
//#endregion
exports.maintainxListLocations = maintainxListLocations;

//# sourceMappingURL=list-locations.cjs.map