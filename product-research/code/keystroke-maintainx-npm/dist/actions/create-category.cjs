require("../app.cjs");
const require_action = require("../action.cjs");
let zod = require("zod");
//#region src/actions/create-category.ts
const MaintainxCreateCategoryInput = zod.z.object({
	label: zod.z.string().describe("Category label used when displaying the category"),
	description: zod.z.string().describe("Description field for additional information about the category").optional()
}).describe("Request model for creating a category.");
const MaintainxCreateCategory_CategoryDataSchema = zod.z.object({
	id: zod.z.number().int().describe("Global identifier for the category").nullable(),
	label: zod.z.string().describe("Label used when displaying the category").nullable(),
	description: zod.z.string().describe("Description field for additional information").nullable().optional()
}).passthrough().describe("Model for category data in the response.");
const MaintainxCreateCategoryOutput = zod.z.object({ category: MaintainxCreateCategory_CategoryDataSchema.nullable() }).passthrough().describe("Response model for creating a category.");
const maintainxCreateCategory = require_action.action("MAINTAINX_CREATE_CATEGORY", {
	slug: "maintainx-create-category",
	name: "Create Category",
	description: "Tool to create a new category in MaintainX for organizing work orders, assets, and other items. Use when you need to add a new category to the organization's classification system.",
	input: MaintainxCreateCategoryInput,
	output: MaintainxCreateCategoryOutput
});
//#endregion
exports.maintainxCreateCategory = maintainxCreateCategory;

//# sourceMappingURL=create-category.cjs.map