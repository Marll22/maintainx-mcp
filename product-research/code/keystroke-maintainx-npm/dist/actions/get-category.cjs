require("../app.cjs");
const require_action = require("../action.cjs");
let zod = require("zod");
//#region src/actions/get-category.ts
const MaintainxGetCategoryInput = zod.z.object({ id: zod.z.number().int().describe("ID of the category to retrieve") }).describe("Request model for getting a category.");
const MaintainxGetCategory_CategoryDetailsSchema = zod.z.object({
	id: zod.z.number().int().describe("Global ID of the category").nullable(),
	label: zod.z.string().describe("Label used when displaying the category").nullable(),
	updatedAt: zod.z.string().describe("Date & time at which the category was last updated").nullable().optional(),
	description: zod.z.string().describe("Description field for additional information").nullable().optional(),
	workOrderCount: zod.z.number().int().describe("The amount of work orders using that category in your organization").nullable().optional()
}).passthrough().describe("Model for category details.");
const MaintainxGetCategoryOutput = zod.z.object({ category: MaintainxGetCategory_CategoryDetailsSchema.nullable() }).passthrough().describe("Response model for getting a category.");
const maintainxGetCategory = require_action.action("MAINTAINX_GET_CATEGORY", {
	slug: "maintainx-get-category",
	name: "Get Category",
	description: "Tool to retrieve detailed information about a specific category by its ID. Use when you need to get the label, description, update time, or work order count for a category.",
	input: MaintainxGetCategoryInput,
	output: MaintainxGetCategoryOutput
});
//#endregion
exports.maintainxGetCategory = maintainxGetCategory;

//# sourceMappingURL=get-category.cjs.map