import "../app.mjs";
import { action } from "../action.mjs";
import { z } from "zod";
//#region src/actions/find-entity.ts
const MaintainxFindEntityInput = z.object({
	limit: z.number().int().describe("Max number of results to return (1-200)").optional(),
	offset: z.number().int().describe("Number of items to skip for pagination").optional(),
	status: z.string().describe("Filter by status (applicable for workorders)").optional(),
	sort_by: z.string().describe("Field to sort results by").optional(),
	sort_order: z.string().describe("Sort order (asc or desc)").optional(),
	entity_type: z.enum([
		"workorders",
		"users",
		"locations",
		"assets",
		"teams"
	]).describe("Type of entity to search for. Supported types: 'workorders' (searchable by title), 'locations' (searchable by name), 'assets' (searchable by name), 'users' (filterable by email only), 'teams' (no search/filter supported). Note: This is NOT the search query - use 'search_query' parameter to specify what you're searching for."),
	search_query: z.string().describe("Text to filter entities. For 'workorders' filters by title, for 'locations' and 'assets' filters by name, for 'users' filters by email (must be valid email format). Not supported for 'teams' endpoint.").optional()
}).describe("Request model for finding entities.");
const MaintainxFindEntity_EntityResponseSchema = z.object({
	id: z.number().int().describe("Entity ID").nullable(),
	name: z.string().describe("Entity name or title").nullable().optional(),
	type: z.string().describe("Entity type").nullable(),
	status: z.string().describe("Entity status if applicable").nullable().optional(),
	created_at: z.string().describe("Creation timestamp").nullable().optional(),
	updated_at: z.string().describe("Last update timestamp").nullable().optional()
}).passthrough().describe("Base model for entity response.");
const maintainxFindEntity = action("MAINTAINX_FIND_ENTITY", {
	slug: "maintainx-find-entity",
	name: "Find Entity",
	description: "A tool to search and find specific entities within MaintainX by specified fields. This tool allows users to search for different types of entities including work orders, users, and locations.",
	input: MaintainxFindEntityInput,
	output: z.object({
		results: z.array(MaintainxFindEntity_EntityResponseSchema).describe("List of found entities"),
		has_more: z.boolean().describe("Whether there are more results available").nullable(),
		total_count: z.number().int().describe("Total number of matching entities").nullable()
	}).passthrough().describe("Response model for find entity endpoint.")
});
//#endregion
export { maintainxFindEntity };

//# sourceMappingURL=find-entity.mjs.map