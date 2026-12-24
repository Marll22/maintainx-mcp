import "../app.mjs";
import { action } from "../action.mjs";
import { z } from "zod";
//#region src/actions/list-categories.ts
const MaintainxListCategoriesInput = z.object({
	limit: z.number().int().describe("Max number of Categories returned (1-200). Default is 100.").optional(),
	cursor: z.string().describe("Last pagination reference").optional()
}).describe("Request model for listing categories.");
const MaintainxListCategories_CategorySchema = z.object({
	id: z.number().int().describe("ID of the category").nullable(),
	label: z.string().describe("Label used when displaying the category").nullable(),
	description: z.string().describe("Description field for additional information").nullable().optional()
}).passthrough().describe("Model for a single category.");
const maintainxListCategories = action("MAINTAINX_LIST_CATEGORIES", {
	slug: "maintainx-list-categories",
	name: "List Categories",
	description: "This tool retrieves a list of all categories in your MaintainX organization. Categories are used to organize and classify work orders, assets, and other items in the system. It supports listing the categories with pagination and provides details such as category_id, name, description, and timestamps for creation and update.",
	input: MaintainxListCategoriesInput,
	output: z.object({
		categories: z.array(MaintainxListCategories_CategorySchema).describe("List of categories"),
		nextCursor: z.string().describe("Cursor for the next page of results").nullable().optional(),
		nextPageUrl: z.string().describe("URL for the next page of results").nullable().optional()
	}).passthrough().describe("Response model for listing categories.")
});
//#endregion
export { maintainxListCategories };

//# sourceMappingURL=list-categories.mjs.map