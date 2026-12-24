import "../app.mjs";
import { action } from "../action.mjs";
import { z } from "zod";
//#region src/actions/get-workorders-costs.ts
const MaintainxGetWorkordersCostsInput = z.object({ id: z.number().int().describe("ID of the work order") }).describe("Request model for getting work order costs.");
const MaintainxGetWorkordersCosts_CostsSchema = z.object({
	rows: z.array(z.record(z.string(), z.unknown())).describe("List of cost row items for the work order"),
	total: z.number().describe("Total cost in cents of the work order").nullable()
}).passthrough().describe("Model representing costs information.");
const maintainxGetWorkordersCosts = action("MAINTAINX_GET_WORKORDERS_COSTS", {
	slug: "maintainx-get-workorders-costs",
	name: "Get Work Order Costs",
	description: "Tool to retrieve costs information for a specific work order by its ID. Use when you need to get detailed cost breakdown including total costs and individual cost rows for a work order.",
	input: MaintainxGetWorkordersCostsInput,
	output: z.object({ costs: MaintainxGetWorkordersCosts_CostsSchema.nullable() }).passthrough().describe("Response model for getting work order costs.")
});
//#endregion
export { maintainxGetWorkordersCosts };

//# sourceMappingURL=get-workorders-costs.mjs.map