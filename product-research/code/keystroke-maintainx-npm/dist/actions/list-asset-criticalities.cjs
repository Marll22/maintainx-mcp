require("../app.cjs");
const require_action = require("../action.cjs");
let zod = require("zod");
//#region src/actions/list-asset-criticalities.ts
const MaintainxListAssetCriticalitiesInput = zod.z.object({
	label: zod.z.string().describe("Will only show asset importances that match the label").optional(),
	level: zod.z.number().int().describe("Will only show asset importances that match the level").optional(),
	limit: zod.z.number().int().default(100).describe("Max number of Asset Criticalities returned").optional(),
	cursor: zod.z.string().describe("Last pagination reference").optional(),
	x_organization_id: zod.z.number().int().describe("Required if using a multi organizations token").optional()
}).describe("Request model for listing asset criticalities.");
const MaintainxListAssetCriticalities_AssetCriticalitySchema = zod.z.object({
	id: zod.z.number().int().describe("ID of the asset criticality").nullable(),
	label: zod.z.string().describe("Label used when displaying the asset criticality").nullable(),
	level: zod.z.number().int().describe("Level of the asset criticality").nullable()
}).passthrough().describe("Model for a single asset criticality.");
const MaintainxListAssetCriticalitiesOutput = zod.z.object({
	nextCursor: zod.z.string().describe("The cursor to retrieve the next page of Asset Criticalities").nullable().optional(),
	nextPageUrl: zod.z.string().describe("Path with query parameters that can be used to retrieve the next page of Asset Criticalities").nullable().optional(),
	assetCriticalities: zod.z.array(MaintainxListAssetCriticalities_AssetCriticalitySchema).describe("List of asset criticalities")
}).passthrough().describe("Response model for listing asset criticalities.");
const maintainxListAssetCriticalities = require_action.action("MAINTAINX_LIST_ASSET_CRITICALITIES", {
	slug: "maintainx-list-asset-criticalities",
	name: "List Asset Criticalities",
	description: "Tool to retrieve a list of asset criticalities from MaintainX. Use when you need to get all available asset criticality levels in the organization, optionally filtered by label or level.",
	input: MaintainxListAssetCriticalitiesInput,
	output: MaintainxListAssetCriticalitiesOutput
});
//#endregion
exports.maintainxListAssetCriticalities = maintainxListAssetCriticalities;

//# sourceMappingURL=list-asset-criticalities.cjs.map