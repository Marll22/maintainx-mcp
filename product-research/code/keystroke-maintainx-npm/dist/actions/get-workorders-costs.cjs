require("../app.cjs");
const require_action = require("../action.cjs");
let zod = require("zod");
//#region src/actions/get-workorders-costs.ts
const MaintainxGetWorkordersCostsInput = zod.z.object({ id: zod.z.number().int().describe("ID of the work order") }).describe("Request model for getting work order costs.");
const MaintainxGetWorkordersCosts_CostsSchema = zod.z.object({
	rows: zod.z.array(zod.z.record(zod.z.string(), zod.z.unknown())).describe("List of cost row items for the work order"),
	total: zod.z.number().describe("Total cost in cents of the work order").nullable()
}).passthrough().describe("Model representing costs information.");
const MaintainxGetWorkordersCostsOutput = zod.z.object({ costs: MaintainxGetWorkordersCosts_CostsSchema.nullable() }).passthrough().describe("Response model for getting work order costs.");
const maintainxGetWorkordersCosts = require_action.action("MAINTAINX_GET_WORKORDERS_COSTS", {
	slug: "maintainx-get-workorders-costs",
	name: "Get Work Order Costs",
	description: "Tool to retrieve costs information for a specific work order by its ID. Use when you need to get detailed cost breakdown including total costs and individual cost rows for a work order.",
	input: MaintainxGetWorkordersCostsInput,
	output: MaintainxGetWorkordersCostsOutput
});
//#endregion
exports.maintainxGetWorkordersCosts = maintainxGetWorkordersCosts;

//# sourceMappingURL=get-workorders-costs.cjs.map