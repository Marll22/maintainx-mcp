import "../app.mjs";
import { action } from "../action.mjs";
import { z } from "zod";
//#region src/actions/get-category.ts
const MaintainxGetCategoryInput = z.object({ id: z.number().int().describe("ID of the category to retrieve") }).describe("Request model for getting a category.");
const MaintainxGetCategory_CategoryDetailsSchema = z.object({
	id: z.number().int().describe("Global ID of the category").nullable(),
	label: z.string().describe("Label used when displaying the category").nullable(),
	updatedAt: z.string().describe("Date & time at which the category was last updated").nullable().optional(),
	description: z.string().describe("Description field for additional information").nullable().optional(),
	workOrderCount: z.number().int().describe("The amount of work orders using that category in your organization").nullable().optional()
}).passthrough().describe("Model for category details.");
const maintainxGetCategory = action("MAINTAINX_GET_CATEGORY", {
	slug: "maintainx-get-category",
	name: "Get Category",
	description: "Tool to retrieve detailed information about a specific category by its ID. Use when you need to get the label, description, update time, or work order count for a category.",
	input: MaintainxGetCategoryInput,
	output: z.object({ category: MaintainxGetCategory_CategoryDetailsSchema.nullable() }).passthrough().describe("Response model for getting a category.")
});
//#endregion
export { maintainxGetCategory };

//# sourceMappingURL=get-category.mjs.map