require("../app.cjs");
const require_action = require("../action.cjs");
let zod = require("zod");
//#region src/actions/list-categories.ts
const MaintainxListCategoriesInput = zod.z.object({
	limit: zod.z.number().int().describe("Max number of Categories returned (1-200). Default is 100.").optional(),
	cursor: zod.z.string().describe("Last pagination reference").optional()
}).describe("Request model for listing categories.");
const MaintainxListCategories_CategorySchema = zod.z.object({
	id: zod.z.number().int().describe("ID of the category").nullable(),
	label: zod.z.string().describe("Label used when displaying the category").nullable(),
	description: zod.z.string().describe("Description field for additional information").nullable().optional()
}).passthrough().describe("Model for a single category.");
const MaintainxListCategoriesOutput = zod.z.object({
	categories: zod.z.array(MaintainxListCategories_CategorySchema).describe("List of categories"),
	nextCursor: zod.z.string().describe("Cursor for the next page of results").nullable().optional(),
	nextPageUrl: zod.z.string().describe("URL for the next page of results").nullable().optional()
}).passthrough().describe("Response model for listing categories.");
const maintainxListCategories = require_action.action("MAINTAINX_LIST_CATEGORIES", {
	slug: "maintainx-list-categories",
	name: "List Categories",
	description: "This tool retrieves a list of all categories in your MaintainX organization. Categories are used to organize and classify work orders, assets, and other items in the system. It supports listing the categories with pagination and provides details such as category_id, name, description, and timestamps for creation and update.",
	input: MaintainxListCategoriesInput,
	output: MaintainxListCategoriesOutput
});
//#endregion
exports.maintainxListCategories = maintainxListCategories;

//# sourceMappingURL=list-categories.cjs.map