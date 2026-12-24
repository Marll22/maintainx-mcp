import "../app.mjs";
import { action } from "../action.mjs";
import { z } from "zod";
//#region src/actions/create-category.ts
const MaintainxCreateCategoryInput = z.object({
	label: z.string().describe("Category label used when displaying the category"),
	description: z.string().describe("Description field for additional information about the category").optional()
}).describe("Request model for creating a category.");
const MaintainxCreateCategory_CategoryDataSchema = z.object({
	id: z.number().int().describe("Global identifier for the category").nullable(),
	label: z.string().describe("Label used when displaying the category").nullable(),
	description: z.string().describe("Description field for additional information").nullable().optional()
}).passthrough().describe("Model for category data in the response.");
const maintainxCreateCategory = action("MAINTAINX_CREATE_CATEGORY", {
	slug: "maintainx-create-category",
	name: "Create Category",
	description: "Tool to create a new category in MaintainX for organizing work orders, assets, and other items. Use when you need to add a new category to the organization's classification system.",
	input: MaintainxCreateCategoryInput,
	output: z.object({ category: MaintainxCreateCategory_CategoryDataSchema.nullable() }).passthrough().describe("Response model for creating a category.")
});
//#endregion
export { maintainxCreateCategory };

//# sourceMappingURL=create-category.mjs.map