require("../app.cjs");
const require_action = require("../action.cjs");
let zod = require("zod");
//#region src/actions/find-entity.ts
const MaintainxFindEntityInput = zod.z.object({
	limit: zod.z.number().int().describe("Max number of results to return (1-200)").optional(),
	offset: zod.z.number().int().describe("Number of items to skip for pagination").optional(),
	status: zod.z.string().describe("Filter by status (applicable for workorders)").optional(),
	sort_by: zod.z.string().describe("Field to sort results by").optional(),
	sort_order: zod.z.string().describe("Sort order (asc or desc)").optional(),
	entity_type: zod.z.enum([
		"workorders",
		"users",
		"locations",
		"assets",
		"teams"
	]).describe("Type of entity to search for. Supported types: 'workorders' (searchable by title), 'locations' (searchable by name), 'assets' (searchable by name), 'users' (filterable by email only), 'teams' (no search/filter supported). Note: This is NOT the search query - use 'search_query' parameter to specify what you're searching for."),
	search_query: zod.z.string().describe("Text to filter entities. For 'workorders' filters by title, for 'locations' and 'assets' filters by name, for 'users' filters by email (must be valid email format). Not supported for 'teams' endpoint.").optional()
}).describe("Request model for finding entities.");
const MaintainxFindEntity_EntityResponseSchema = zod.z.object({
	id: zod.z.number().int().describe("Entity ID").nullable(),
	name: zod.z.string().describe("Entity name or title").nullable().optional(),
	type: zod.z.string().describe("Entity type").nullable(),
	status: zod.z.string().describe("Entity status if applicable").nullable().optional(),
	created_at: zod.z.string().describe("Creation timestamp").nullable().optional(),
	updated_at: zod.z.string().describe("Last update timestamp").nullable().optional()
}).passthrough().describe("Base model for entity response.");
const MaintainxFindEntityOutput = zod.z.object({
	results: zod.z.array(MaintainxFindEntity_EntityResponseSchema).describe("List of found entities"),
	has_more: zod.z.boolean().describe("Whether there are more results available").nullable(),
	total_count: zod.z.number().int().describe("Total number of matching entities").nullable()
}).passthrough().describe("Response model for find entity endpoint.");
const maintainxFindEntity = require_action.action("MAINTAINX_FIND_ENTITY", {
	slug: "maintainx-find-entity",
	name: "Find Entity",
	description: "A tool to search and find specific entities within MaintainX by specified fields. This tool allows users to search for different types of entities including work orders, users, and locations.",
	input: MaintainxFindEntityInput,
	output: MaintainxFindEntityOutput
});
//#endregion
exports.maintainxFindEntity = maintainxFindEntity;

//# sourceMappingURL=find-entity.cjs.map